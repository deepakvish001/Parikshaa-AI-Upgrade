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
    """The largest and the busiest shard, the owner search and the price. The numbers are exact fractions."""
    gb, writes, price = need["machines"][design["machine"]]
    shards = design["shards"]
    big, hot = (need["big_percent"], need["hot_percent"]) if shards > 1 else (100, 100)
    grown = need["gb_now"] + need["gb_year"] * need["years"]
    return {
        "disk_used": Fraction(grown * big, 100 * shards * gb),
        "writes_used": Fraction(need["writes"] * hot, 100 * shards * writes),
        "search_ms": need["find_ms"] + need["ask_ms"] * shards,
        "cost": shards * price,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"machine": (0, len(need["machines"]) - 1), "shards": (1, 200)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("size", m["disk_used"] <= Fraction(75, 100)),
        ("writes", m["writes_used"] <= Fraction(60, 100)),
        ("search", m["search_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for machine in range(len(need["machines"])):
        for shards in range(1, 201):
            design = {"machine": machine, "shards": shards}
            if all(ok for _, ok in report(need, design)):
                return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
