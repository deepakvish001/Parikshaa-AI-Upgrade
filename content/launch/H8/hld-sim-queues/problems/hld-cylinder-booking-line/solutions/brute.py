import json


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


def first(need):
    for lines in range(1, min(500, need["budget"] // need["line_price"]) + 1):
        for workers in range(1, 101):
            design = {"workers": workers, "queue_limit": lines}
            r = report(need, design)
            if not r[2][1]:
                break
            if all(ok for _, ok in r):
                return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
