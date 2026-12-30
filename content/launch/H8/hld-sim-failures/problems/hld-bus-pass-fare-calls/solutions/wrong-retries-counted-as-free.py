import json


def plan(need):
    timeouts = sorted({seconds for rows in need["answers"].values() for seconds, _ in rows})
    best = None
    for timeout in timeouts:
        for tries in range(1, 7):
            design = {"timeout_s": timeout, "tries": tries, "workers": 1}
            hours = simulate(need, design)["hours"].values()
            busy = max(h["busy"] for h in hours)
            once = simulate(need, {**design, "tries": 1})["hours"].values()
            workers = max(1, -(-max(h["busy"] for h in once) * 100 // 80))
            if workers > 5000:
                continue
            design["workers"] = int(workers)
            held = dict(report(need, design))
            if held["success"] and held["wait"] and held["office"]:
                if best is None or workers < best["workers"]:
                    best = design
    if best is None or best["workers"] * need["worker_price"] > need["budget"]:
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
    """Both hours with this design. Every value is an exact fraction."""
    timeout, tries, workers = design["timeout_s"], design["tries"], design["workers"]
    hours = {}
    for hour, rows in need["answers"].items():
        fail = 1 - Fraction(sum(percent for seconds, percent in rows if seconds <= timeout), 100)
        held = fail * timeout + Fraction(sum(s * percent for s, percent in rows if s <= timeout), 100)
        calls = sum(fail ** i for i in range(tries))  # the mean number of tries of one renewal
        hours[hour] = {
            "success": 1 - fail ** tries,
            "office": need["renewals"] * calls,
            "busy": need["renewals"] * calls * held,
        }
    return {"hours": hours, "wait": tries * timeout, "cost": workers * need["worker_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"timeout_s": (1, 60), "tries": (1, 6), "workers": (1, 5000)}):
        return [("design", False)]
    m = simulate(need, design)
    hours = m["hours"]
    return [
        ("success", all(hours[h]["success"] >= Fraction(need["success"][h], 100) for h in hours)),
        ("wait", m["wait"] <= need["wait_s"]),
        ("office", all(hours[h]["office"] <= need["office_rps"] for h in hours)),
        ("workers", all(hours[h]["busy"] <= design["workers"] * Fraction(80, 100) for h in hours)),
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
