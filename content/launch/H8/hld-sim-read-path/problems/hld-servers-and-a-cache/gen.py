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
    """One second of the catalogue at its peak. The numbers are exact fractions."""
    room = design["cache_gb"] * need["titles_per_gb"]  # titles that still fit in the cache
    hits, reads_all = Fraction(0), 0
    for titles, reads in need["shelves"]:
        cached = min(room, titles)
        hits += Fraction(reads * cached, titles)
        room -= cached
        reads_all += reads
    misses = reads_all - hits
    work_ms = hits * need["hit_ms"] + misses * need["miss_ms"]
    busy = work_ms / (design["servers"] * 4000)
    cost = design["servers"] * need["server_price"] + design["cache_gb"] * need["gb_price"]
    return {"hits": hits, "misses": misses, "work_ms": work_ms, "busy": busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "cache_gb": (0, 256)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["busy"] <= Fraction(70, 100)),
        ("database", m["misses"] <= need["db_limit"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    low = None
    servers = 200
    for gb in range(257):
        base = {**need, "budget": 10**9}
        if not all(ok for _, ok in report(base, {"servers": servers, "cache_gb": gb})):
            continue
        while servers > 1 and report(base, {"servers": servers - 1, "cache_gb": gb})[0][1]:
            servers -= 1
        cost = servers * need["server_price"] + gb * need["gb_price"]
        low = cost if low is None else min(low, cost)
    return low


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    shelves, titles, reads = [], rng.randint(2, 20) * 1000, rng.randint(500, 1500) if small else rng.randint(4000, 20000)
    for _ in range(rng.randint(2, 4) if small else rng.randint(3, 6)):
        shelves.append([titles, reads])
        titles, reads = min(2000000, titles * rng.randint(2, 6)), max(1, reads * rng.randint(20, 70) // 100)
    whole = sum(r for _, r in shelves)
    need = {
        "shelves": shelves,
        "titles_per_gb": rng.choice([2000, 5000, 10000]) if small else rng.choice([5000, 10000, 20000]),
        "hit_ms": rng.randint(1, 2),
        "miss_ms": rng.choice([10, 20, 30, 40]),
        "db_limit": min(20000, max(1, whole * rng.randint(4, 60) // 100)),
        "server_price": rng.randint(20, 90),
        "gb_price": rng.randint(30, 90) if kind == "dear" else rng.randint(1, 5) if kind == "cheap" else rng.randint(3, 40),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 3000
    else:
        none = rng.random() < 0.12
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 4]) // 100
    print(json.dumps(need))
    made += 1
