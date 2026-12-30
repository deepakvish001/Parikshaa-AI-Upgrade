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
    """The peak just after one zone has died. The numbers are exact."""
    zones, servers, copies = design["zones"], design["servers"], design["copies"]
    people, joins, price = need["kinds"][design["kind"]]
    left = zones - 1
    storm = left * servers * joins  # people let in each second
    requests = need["messages"] * min(copies, left) + storm * need["history"]
    zone = need["zone_price"] + servers * price + design["stores"] * need["store_price"]
    return {
        "room_for": left * servers * people,
        "back_after": Fraction(need["online"], zones * storm),
        "store_busy": Fraction(requests, left * design["stores"] * need["store_ops"]),
        "copies_left": copies - 1,
        "cost": zones * zone + copies * need["copy_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"zones": (2, 5), "kind": (0, 2), "servers": (1, 100), "stores": (1, 100), "copies": (1, 5)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("room", m["room_for"] >= need["online"]),
        ("back", m["back_after"] <= need["back_s"]),
        ("store", m["store_busy"] <= Fraction(80, 100)),
        ("safe", design["copies"] <= design["zones"] and m["copies_left"] >= need["safe"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for zones in range(2, 6):
        for copies in range(1, 6):
            for kind in range(3):
                for servers in range(1, 101):
                    design = {"zones": zones, "kind": kind, "servers": servers, "stores": 1, "copies": copies}
                    if not report(need, design)[4][1]:
                        break  # over the budget with one store machine already
                    for stores in range(1, 101):
                        design["stores"] = stores
                        held = report(need, design)
                        if all(ok for _, ok in held):
                            return design
                        if not held[4][1]:
                            break
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
