import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


def cheapest(need):
    costs = []
    for i, kind in enumerate(need["types"]):
        for servers in range(1, need["slots"] + 1):
            design = {"type": i, "servers": servers}
            if report(need, design)[0][1]:
                costs.append(servers * kind["price"])
                break
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    rate = rng.randint(6, 14)
    speeds = rng.sample([100, 150, 200, 300, 500, 800] if small else [200, 400, 600, 1000, 1500, 2500, 4000], rng.randint(2, 3) if small else rng.randint(3, 5))
    types = [{"rps": r, "price": max(1, r * rate * rng.randint(80, 125) // 10000)} for r in speeds]
    need = {
        "pupils": rng.randint(2000, 60000) if small else rng.randint(100000, 500000),
        "pages": rng.randint(3, 10),
        "minutes": rng.choice([5, 10, 15, 20]),
        "slots": rng.randint(1, 6) if kind == "rack" else rng.randint(4, 20) if small else rng.randint(8, 60),
        "types": types,
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 5000
    else:
        none = rng.random() < 0.13 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
