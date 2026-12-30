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


def cheapest(need):
    costs = []
    for machine in range(len(need["machines"])):
        for shards in range(1, 201):
            m = simulate(need, {"machine": machine, "shards": shards})
            if m["search_ms"] > need["limit_ms"]:
                break
            if m["disk_used"] <= Fraction(75, 100) and m["writes_used"] <= Fraction(60, 100):
                costs.append(m["cost"])
                break
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    machines = []
    for _ in range(rng.randint(2, 3 if small else 5)):
        gb, writes = rng.choice([500, 1000, 2000, 4000, 8000]), rng.choice([500, 1000, 2000, 3000, 5000])
        machines.append([gb, writes, 40 + (gb // 100 + writes // 50) * rng.randint(6, 11) // 4])
    shards = rng.randint(1, 8) if small else rng.randint(5, 60)
    # the data and the writes that would fill about so many shards of one type; one of the two is often far smaller
    gb, writes, _ = rng.choice(machines)
    lean = {"size": (100, 40), "writes": (40, 100)}.get(kind, rng.choice([(100, 30), (30, 100), (100, 100)]))
    data = max(20, gb * shards * lean[0] * rng.randint(60, 90) // 14000)
    years = rng.randint(1, 8)
    year = data * rng.randint(0, 80) // 100 // years
    need = {
        "gb_now": data - year * years,
        "gb_year": year,
        "years": years,
        "writes": max(1, writes * shards * lean[1] * rng.randint(60, 90) // 18000),
        "big_percent": rng.randint(100, 170),
        "hot_percent": rng.randint(100, 190),
        "find_ms": rng.randint(5, 40),
        "ask_ms": rng.randint(1, 8),
        "limit_ms": 2000,
        "machines": machines,
        "budget": 1,
    }
    need["limit_ms"] = need["find_ms"] + need["ask_ms"] * max(1, shards * rng.randint(60, 220) // 100) + rng.randint(0, 3)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.75:
            continue
        need["budget"] = 10**6
    else:
        none = rng.random() < 0.1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
