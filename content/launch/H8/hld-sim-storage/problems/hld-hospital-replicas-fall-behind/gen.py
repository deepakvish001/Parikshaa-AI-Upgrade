import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import math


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
    """How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions."""
    units, price = need["machines"][design["machine"]]
    replicas, batch_ms = design["replicas"], design["batch_ms"]
    write_work = need["writes"] * need["write_units"]
    primary_busy = Fraction(need["desk"] + write_work, units)
    batch_work = Fraction(need["batch_units"] * 1000, batch_ms)
    replica_busy = (Fraction(need["lookups"], replicas) + write_work + batch_work) / units
    behind_ms = None  # the replica never catches up
    if replica_busy < 1:
        behind_ms = batch_ms + need["apply_ms"] / (1 - replica_busy)
    return {
        "primary_busy": primary_busy,
        "replica_busy": replica_busy,
        "behind_ms": behind_ms,
        "cost": (1 + replicas) * price,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"machine": (0, len(need["machines"]) - 1), "replicas": (1, 60), "batch_ms": (1, 500)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("primary", m["primary_busy"] <= Fraction(70, 100)),
        ("replicas", m["replica_busy"] <= Fraction(80, 100)),
        ("behind", m["behind_ms"] is not None and m["behind_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    """The least cost of a design that holds everything but the budget: whole search over the waits."""
    best = None
    for units, price in need["machines"]:
        fixed = need["writes"] * need["write_units"]
        if 10 * (need["desk"] + fixed) > 7 * units:
            continue
        for wait in range(1, min(500, need["limit_ms"] - 1) + 1):
            free = max(Fraction(1, 5), Fraction(need["apply_ms"], need["limit_ms"] - wait))
            spare = units * (1 - free) - fixed - Fraction(1000 * need["batch_units"], wait)
            if spare > 0 and need["lookups"] <= 60 * spare:
                cost = (1 + math.ceil(need["lookups"] / spare)) * price
                best = cost if best is None else min(best, cost)
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    base = rng.choice([400, 500, 800] if small else [1000, 2000, 3000])
    sizes = [base * k for k in sorted(rng.sample([1, 2, 3, 4, 6], rng.randint(2, 3 if small else 4)))]
    machines = [[units, 5 + units * rng.randint(18, 30) // 500] for units in sizes]
    rng.shuffle(machines)
    pick = rng.choice(sizes)
    write_units = rng.randint(1, 6)
    heavy = rng.randint(30, 68) if kind == "writes" else rng.randint(0, 40)
    apply_ms = rng.randint(1, 5) if small else rng.randint(2, 20)
    need = {
        "lookups": pick * rng.randint(20, 300) // 100 if small else min(200000, pick * rng.randint(100, 1200) // 100),
        "desk": pick * rng.randint(0, 5) // 100,
        "writes": pick * heavy // 100 // write_units,
        "write_units": write_units,
        "batch_units": rng.randint(1, 4) if small else rng.randint(4, 30),
        "apply_ms": apply_ms,
        "limit_ms": rng.randint(15, 60) if small else apply_ms * rng.randint(3, 9) + rng.randint(5, 150),
        "machines": machines,
        "budget": 1,
    }
    if kind == "tight":
        need["limit_ms"] = apply_ms * 2 + rng.randint(5, 25)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 60 if small else 10**5
    else:
        none = rng.random() < 0.1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
