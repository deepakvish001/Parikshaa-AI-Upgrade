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
    """The seconds of the raid. Loads and rooms are operations a second of all servers together, as exact fractions."""
    edges, every, keep = design["edges"], design["every"], design["keep"]
    phones = need["viewers"] + need["joiners"]
    edge_room = Fraction(80 * edges * need["edge_ops"], 100)
    origin_room = Fraction(80 * (design["origins"] - 1) * need["origin_ops"], 100)
    if design["push"]:
        edge_ok = phones <= edges * need["edge_conns"]
        origin_load = edges * need["answers"] * need["burst"]
        late = phones * need["burst"] / edge_room
    else:
        asked = Fraction(phones, every)
        edge_ok = asked <= edge_room
        origin_load = asked if keep == 0 else min(asked, Fraction(edges * need["answers"], keep))
        late = every + keep
    cost = edges * need["edge_price"] + design["origins"] * need["origin_price"]
    return {"edge_ok": edge_ok, "origin_ok": origin_load <= origin_room, "late": late, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"push": (0, 1), "every": (1, 60), "keep": (0, 60), "edges": (1, 500), "origins": (2, 50)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("edge", m["edge_ok"]),
        ("origin", m["origin_ok"]),
        ("fresh", m["late"] <= need["late_s"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    ways = [(1, 1, 0)]
    ways += [(0, every, keep) for every in range(1, need["late_s"] + 1) for keep in range(need["late_s"] + 1)]
    for edges in range(1, 501):
        for origins in range(2, 51):
            if edges * need["edge_price"] + origins * need["origin_price"] > need["budget"]:
                break
            for push, every, keep in ways:
                design = {"push": push, "every": every, "keep": keep, "edges": edges, "origins": origins}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
