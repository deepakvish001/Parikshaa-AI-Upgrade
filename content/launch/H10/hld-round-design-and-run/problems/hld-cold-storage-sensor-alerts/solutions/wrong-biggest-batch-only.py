import json


def up(a, b):
    return -(-a // b)


def plan(need):
    sensors, every = need["sensors"], need["every_s"]
    for_rate = up(sensors, every * need["part_rps"])
    for_disk = up(sensors * 86400 * need["keep_days"] * 200, every * need["node_gb"] * 10**9)
    enough_checkers = up(sensors, every * need["check_rps"])
    best = None
    for batch in range(500, 501):
        batch_ms = need["call_ms"] + batch * need["row_ms"]
        workers = up(sensors * (need["away_s"] + need["catch_s"]) * batch_ms, every * 1000 * batch * need["catch_s"])
        nodes = max(for_disk, up(1000 * workers, batch_ms * need["node_writes"]))
        for checkers in (0, enough_checkers):
            if checkers:
                quick = 1 + need["sms_s"] <= 10
            else:
                fill = 1000 * batch * workers * every  # over sensors: ms
                quick = fill + (batch_ms + 1000 * need["sms_s"]) * sensors <= 10000 * sensors
            partitions = max(for_rate, workers, checkers)
            if not quick or partitions > 200 or nodes > 100:
                continue
            cost = partitions * need["part_price"] + (workers + checkers) * need["worker_price"] + nodes * need["node_price"]
            if best is None or cost < best[0]:
                best = (cost, {"partitions": partitions, "workers": workers, "batch": batch, "checkers": checkers, "nodes": nodes})
    if best is None or best[0] > need["budget"]:
        return None
    return best[1]


# ---- The simulator. The judge runs your design in the same one. ----
from fractions import Fraction


def bad_design(design, limits):
    """Why this is no design at all, or None: every name of `limits` with a whole number in its range, and no other name."""
    if not isinstance(design, dict) or set(design) != set(limits):
        return "a design has exactly these names: " + ", ".join(limits)
    for name, (low, high) in limits.items():
        if type(design[name]) is not int or not low <= design[name] <= high:
            return f"{name} is a whole number from {low} to {high}"
    return None


def simulate(need, design):
    """The pipeline on a normal day, and while it clears the pile. Exact fractions."""
    p, w, b, c, n = (design[k] for k in ("partitions", "workers", "batch", "checkers", "nodes"))
    r = Fraction(need["sensors"], need["every_s"])
    batch_ms = need["call_ms"] + b * need["row_ms"]
    batches = Fraction(1000 * w, batch_ms)  # a second, when no worker pauses
    seen = Fraction(1) if c else b * w / r + Fraction(batch_ms, 1000)
    return {
        "part_busy": r / (p * need["part_rps"]),
        "alert_s": seen + need["sms_s"],
        "check_busy": r / (c * need["check_rps"]) if c else 0,
        "written": batches * b * need["catch_s"],
        "to_write": r * (need["away_s"] + need["catch_s"]),
        "write_busy": batches / (n * need["node_writes"]),
        "disk_busy": r * 86400 * need["keep_days"] * 200 / (n * need["node_gb"] * 10**9),
        "cost": p * need["part_price"] + (w + c) * need["worker_price"] + n * need["node_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"partitions": (1, 200), "workers": (1, 200), "batch": (1, 500), "checkers": (0, 200), "nodes": (1, 100)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("queue", m["part_busy"] <= 1 and design["partitions"] >= max(design["workers"], design["checkers"])),
        ("alerts", m["alert_s"] <= 10 and m["check_busy"] <= 1),
        ("catch_up", m["written"] >= m["to_write"]),
        ("store", m["write_busy"] <= 1 and m["disk_busy"] <= 1),
        ("cost", m["cost"] <= need["budget"]),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = plan(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
