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


import math


def simulate(need, design):
    """The fullest and the busiest shard of all years, the data moved and the price. Exact fractions."""
    now, later, split_year = design["now"], design["later"], design["split_year"]
    disk_used = rps_used = Fraction(0)
    moved, shard_years = Fraction(0), 0
    for year in range(1, need["years"] + 1):
        gb = need["gb_first"] + (year - 1) * need["gb_year"]
        rps = need["rps_first"] + (year - 1) * need["rps_year"]
        shards = now if year <= split_year else later
        disk_used = max(disk_used, Fraction(gb, shards * need["shard_gb"]))
        rps_used = max(rps_used, Fraction(rps, shards * need["shard_rps"]))
        shard_years += shards
        if year == split_year < need["years"]:
            moved = gb * (1 - Fraction(min(now, later), math.lcm(now, later)))
    return {"disk_used": disk_used, "rps_used": rps_used, "moved_gb": moved, "cost": shard_years * need["price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"now": (1, 64), "later": (1, 64), "split_year": (1, 10)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("size", m["disk_used"] <= Fraction(80, 100)),
        ("load", m["rps_used"] <= Fraction(70, 100)),
        ("moved", m["moved_gb"] <= need["move_gb"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    top = min(64, need["budget"] // need["price"])
    for split_year in range(1, need["years"] + 1):
        for now in range(1, top + 1):
            for later in range(1, top + 1):
                design = {"now": now, "later": later, "split_year": split_year}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
