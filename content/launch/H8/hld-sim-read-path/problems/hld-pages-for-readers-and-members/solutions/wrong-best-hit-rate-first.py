import json


def plan(need):
    most_busy = min(Fraction(70, 100), 1 - Fraction(need["member_ms"], need["member_limit_ms"]))
    if most_busy <= 0:
        return None
    best = None
    most = min(64, need["ram_mb"] // need["worker_mb"])
    for workers in range(1, most + 1):
        one = simulate(need, {"servers": 1, "workers": workers})
        if one["queries"] > need["db_limit"]:
            continue
        if need["ram_mb"] - workers * need["worker_mb"] < need["hits"][-1][0]:
            break
        servers = -(-one["busy"] // most_busy)
        if best is None or servers < best["servers"]:
            best = {"servers": servers, "workers": workers}
    if best is None or best["servers"] > 200 or best["servers"] * need["server_price"] > need["budget"]:
        return None
    return best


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
    """One second of the site at its peak. The numbers are exact fractions."""
    servers, workers = design["servers"], design["workers"]
    used = workers * need["worker_mb"]
    free = max(0, need["ram_mb"] - used)
    percent = max(p for mb, p in need["hits"] if mb <= free)
    hits = Fraction(need["public"] * percent, 100)
    misses = need["public"] - hits
    work_ms = hits * need["hit_ms"] + misses * need["miss_ms"] + need["members"] * need["member_ms"]
    busy = work_ms / (servers * workers * 1000)
    member_ms = need["member_ms"] / (1 - busy) if busy < 1 else None  # None: they wait for ever
    queries = misses + need["members"] * need["member_queries"]
    return {"used_mb": used, "busy": busy, "queries": queries, "member_ms": member_ms, "cost": servers * need["server_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "workers": (1, 64)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("memory", m["used_mb"] <= need["ram_mb"]),
        ("workers", m["busy"] <= Fraction(70, 100)),
        ("database", m["queries"] <= need["db_limit"]),
        ("member_time", m["member_ms"] is not None and m["member_ms"] <= need["member_limit_ms"]),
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
