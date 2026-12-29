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


def cheapest(need):
    """The fewest edges by binary search in the simulator, then the fewest origins, for push and each poll."""
    most, costs = {**need, "budget": 10**9}, []
    ways = [(1, 1, 0)] + [(0, e, need["late_s"] - e) for e in range(1, need["late_s"] + 1)]

    def fewest(design, name, low, high, wanted):
        while low < high:
            mid = (low + high) // 2
            held = dict(report(most, {**design, name: mid}))
            if all(held[w] for w in wanted):
                high = mid
            else:
                low = mid + 1
        return low

    for push, every, keep in ways:
        design = {"push": push, "every": every, "keep": keep, "edges": 1, "origins": 2}
        design["edges"] = fewest(design, "edges", 1, 500, ("edge", "fresh"))
        design["origins"] = fewest(design, "origins", 2, 50, ("origin",))
        if all(ok for _, ok in report(most, design)):
            costs.append((simulate(most, design)["cost"], push, keep))
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    viewers = rng.randint(2000, 30000) if small else rng.randint(100000, 3000000)
    burst = rng.randint(4, 15) if kind == "updates" else rng.randint(1, 8)
    late = rng.randint(1, 8) if small else rng.randint(1, 20)
    if made % 2:  # fresh scores and few updates: the push has its chance
        burst, late = rng.randint(1, 3), rng.randint(1, 6)
    need = {
        "viewers": viewers,
        "joiners": viewers * rng.randint(0, 100) // 100,
        "late_s": late,
        "burst": burst,
        "answers": rng.choice([50, 100, 200, 400] if small else [200, 500, 1000, 2000]),
        "edge_ops": rng.choice([2000, 3000, 5000] if small else [10000, 20000, 40000]),
        "edge_conns": rng.choice([3000, 5000, 10000] if small else [30000, 50000, 100000]),
        "origin_ops": rng.choice([500, 1000] if small else [2000, 5000, 10000]),
        "edge_price": rng.randint(8, 40),
        "origin_price": rng.randint(30, 90) if kind == "dear" else rng.randint(8, 50),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 700 if small else 10**5
    else:
        if small and low[0] > 800:
            continue
        if low[1] != made % 2 and rng.random() < 0.9:  # push and poll both win often
            continue
        if low[1] == 0 and low[2] < 2 and rng.random() < 0.6:  # often the edge should keep answers longer
            continue
        none = rng.random() < 0.1 and low[0] > 1
        need["budget"] = low[0] - 1 if none else low[0] + low[0] * rng.choice([0, 0, 2, 4]) // 100
    print(json.dumps(need))
    made += 1
