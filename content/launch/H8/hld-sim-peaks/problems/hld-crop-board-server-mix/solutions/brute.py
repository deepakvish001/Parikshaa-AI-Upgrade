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
    """The season with these contracts: the most extra servers in an hour, the deposit and the bill."""
    full, market = design["full"], design["market"]
    most, hours, all_days = 0, 0, 0
    for days, wanted in need["kinds"]:
        all_days += days
        for h, servers in enumerate(wanted):
            running = full + (market if need["open"] <= h < need["close"] else 0)
            extra = max(0, servers - running)
            most = max(most, extra)
            hours += days * extra
    contracts = all_days * (full * need["full_price"] + market * need["market_price"])
    return {
        "extra": most,
        "deposit": full * need["full_deposit"] + market * need["market_deposit"],
        "cost": contracts + hours * need["hour_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"full": (0, 300), "market": (0, 300)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("never_short", m["extra"] <= need["spare"]),
        ("deposit", m["deposit"] <= need["cash"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    top = max(max(wanted) for _, wanted in need["kinds"])
    for full in range(top + 1):
        for market in range(top + 1):
            design = {"full": full, "market": market}
            if all(ok for _, ok in report(need, design)):
                return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
