import json


def plan(need):
    best = None
    for workers in range(1, 101):
        low, high = 1, 501  # the shortest queue that refuses few enough; 501 is none
        while low < high:
            middle = (low + high) // 2
            m = simulate(need, {"workers": workers, "queue_limit": middle})
            if m["refused"] * 100 <= need["max_refused"] * sum(need["calls"]):
                high = middle
            else:
                low = middle + 1
        if low == 501:
            continue
        design = {"workers": workers, "queue_limit": max(low, min(500, (need["limit"] + 1) * workers * need["per_worker"]))}
        m = simulate(need, design)
        if m["wait"] <= need["limit"] and (best is None or m["cost"] < best[0]):
            best = (m["cost"], design)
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
    """One day on the phone: callers refused, the longest wait of a caller who joined, and the price."""
    can = design["workers"] * need["per_worker"]
    waiting = refused = wait = 0
    for calls in need["calls"]:
        joined = min(calls, design["queue_limit"] - waiting)
        refused += calls - joined
        waiting += joined
        if waiting:
            wait = max(wait, (waiting - 1) // can)  # the last caller in the queue
        waiting -= min(waiting, can)
    cost = design["workers"] * need["worker_price"] + design["queue_limit"] * need["line_price"]
    return {"refused": refused, "wait": wait, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"workers": (1, 100), "queue_limit": (1, 500)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("refused", m["refused"] * 100 <= need["max_refused"] * sum(need["calls"])),
        ("wait", m["wait"] <= need["limit"]),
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
