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
    """The rush at 8 with this design. The numbers are exact fractions."""
    kind, servers = need["types"][design["type"]], design["servers"]
    load = Fraction(need["pupils"] * need["pages"], need["minutes"] * 60)
    busy = load / (servers * kind["rps"])
    return {"load": load, "busy": busy, "cost": servers * kind["price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"type": (0, len(need["types"]) - 1), "servers": (1, 100)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("busy", m["busy"] <= Fraction(70, 100)),
        ("rack", design["servers"] <= need["slots"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for kind in range(len(need["types"])):
        for servers in range(1, 101):
            design = {"type": kind, "servers": servers}
            if all(ok for _, ok in report(need, design)):
                return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
