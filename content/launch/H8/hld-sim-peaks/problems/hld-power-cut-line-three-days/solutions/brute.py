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
    """The three days under this rule: for each the lost calls, the largest fleet, and the sum of the fleet over its slots."""
    out = {}
    per, zones = need["per_server"], need["zones"]
    for day, calls in need["days"].items():
        want, lost, largest, total = [], 0, 0, 0
        for i, n in enumerate(calls):
            fleet = max([design["least"]] + want[max(0, i - 1 - design["hold"]):])
            live = fleet
            if day == "outage" and i == need["cut_at"]:
                live -= -(-fleet // zones)
            lost += max(0, n - live * per)
            largest = max(largest, fleet)
            total += fleet
            want.append(-(-n * 100 // (design["target"] * per)))
        out[day] = {"lost": lost, "largest": largest, "total": total}
    out["cost"] = out["normal"]["total"] * need["price"]
    return out


def report(need, design):
    """Each need with True when this rule holds it."""
    if bad_design(design, {"target": (10, 100), "least": (1, 200), "hold": (0, 8)}):
        return [("design", False)]
    m = simulate(need, design)
    days = ["normal", "festival", "outage"]
    held = [(day, m[day]["lost"] <= need["lost_limit"][day]) for day in days]
    return held + [
        ("quota", max(m[day]["largest"] for day in days) <= need["quota"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    slots = len(need["days"]["normal"])
    top = min(200, need["quota"], need["budget"] // (need["price"] * slots))
    for hold in range(min(8, slots) + 1):
        for least in range(1, top + 1):
            for target in range(100, 9, -1):
                design = {"target": target, "least": least, "hold": hold}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
