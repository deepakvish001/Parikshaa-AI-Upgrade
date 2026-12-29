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


def cheapest(need):
    """The least cost of a plan that holds everything but the budget: all plans, the needs in whole numbers."""
    n, low = need["years"], []
    for k in range(n):
        gb, rps = need["gb_first"] + k * need["gb_year"], need["rps_first"] + k * need["rps_year"]
        low.append(next((s for s in range(1, 65) if 10 * gb <= 8 * s * need["shard_gb"] and 10 * rps <= 7 * s * need["shard_rps"]), 99))
    if low[-1] > 64:
        return None
    found = [low[-1] * n]
    for y in range(1, n):
        gb = need["gb_first"] + (y - 1) * need["gb_year"]
        for a in range(low[y - 1], low[-1]):
            for b in range(low[-1], 65):
                if gb * (b - math.gcd(a, b)) <= need["move_gb"] * b:
                    found.append(a * y + b * (n - y))
                    break
    return min(found) * need["price"]


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    years = rng.randint(2, 4) if small else rng.randint(4, 10)
    first = rng.randint(1, 4) if small else rng.randint(3, 20)
    last = first + rng.randint(1, 5) if small else first + rng.randint(2, 30)
    shard_gb, shard_rps = rng.choice([100, 200, 500, 1000, 4000]), rng.choice([200, 500, 1000, 2000])
    # one of the two needs grows from about `first` to about `last` shards, the other stays below it
    lead, other = rng.randint(75, 100), rng.randint(20, 100)
    gb_part, rps_part = (lead, other) if rng.random() < 0.65 or kind == "move" else (other, lead)
    gb = [max(1, s * shard_gb * 80 * gb_part // 10000) for s in (first, last)]
    rps = [max(1, s * shard_rps * 70 * rps_part // 10000) for s in (first, last)]
    need = {
        "years": years,
        "gb_first": gb[0],
        "gb_year": (gb[1] - gb[0]) // (years - 1),
        "rps_first": rps[0],
        "rps_year": (rps[1] - rps[0]) // (years - 1),
        "shard_gb": shard_gb,
        "shard_rps": shard_rps,
        "move_gb": 0,
        "price": rng.randint(5, 90),
        "budget": 1,
    }
    split = rng.randint(1, years - 1)
    then = need["gb_first"] + (split - 1) * need["gb_year"]
    need["move_gb"] = then * (rng.choice([25, 34, 50, 50, 60, 67]) if kind == "move" else rng.randint(10, 100)) // 100 + 1
    if kind == "over" and rng.random() < 0.15:
        need["gb_first"] = 52 * shard_gb
        need["budget"] = 10**8
        print(json.dumps(need))
        made += 1
        continue
    low = cheapest(need)
    if low is None:
        continue
    none = rng.random() < 0.15
    need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 1, 2]) // 100
    print(json.dumps(need))
    made += 1
