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


def first(need):
    workers = min(5000, need["budget"] // need["worker_price"])
    for timeout in range(1, 61):
        for tries in range(1, 7):
            design = {"timeout_s": timeout, "tries": tries, "workers": workers}
            if all(ok for _, ok in report(need, design)):
                return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
