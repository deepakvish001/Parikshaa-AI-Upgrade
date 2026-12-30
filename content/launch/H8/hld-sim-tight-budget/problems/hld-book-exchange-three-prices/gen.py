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
    """What the database does at the peak with this design. The numbers are exact fractions."""
    units, price = need["machines"][design["size"]]
    copies = 1 + design["replicas"]
    hit = max(percent for gb, percent in need["hits"] if gb <= design["cache_gb"])
    cached = Fraction(need["pages"] * hit, 100)
    writes = need["writes"] * need["write_units"]
    shared = need["pages"] - cached + need["searches"] * need["search_units"]
    busy = (shared / copies + writes) / units
    reads = need["pages"] + need["searches"]
    read_ms = None  # the copies cannot keep up
    if busy < 1:
        read_ms = 1 + (reads - cached) * need["db_ms"] / (1 - busy) / reads
    lag_ms = 0
    if copies > 1:
        lag_ms = Fraction(need["apply_ms"] * units, units - writes) if writes < units else None
    cost = copies * price + design["cache_gb"] * need["gb_price"]
    return {"busy": busy, "read_ms": read_ms, "lag_ms": lag_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"size": (0, len(need["machines"]) - 1), "replicas": (0, 20), "cache_gb": (0, 512)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("database", m["busy"] <= Fraction(75, 100)),
        ("read_time", m["read_ms"] is not None and m["read_ms"] <= need["limit_ms"]),
        ("lag", m["lag_ms"] is not None and m["lag_ms"] <= need["lag_limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    """The lowest price of a design that holds the first three needs: tried from the strongest copies down."""
    low = None
    for gb, _ in need["hits"]:
        for size, (_, price) in enumerate(need["machines"]):
            last = None
            for replicas in range(20, -1, -1):
                r = report(need, {"size": size, "replicas": replicas, "cache_gb": gb})
                if all(ok for _, ok in r[:3]):
                    last = (1 + replicas) * price + gb * need["gb_price"]
            if last is not None and (low is None or last < low):
                low = last
    return low


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    units, price = rng.choice([1000, 2000, 3000] if small else [4000, 8000, 10000]), rng.randint(20, 60)
    first, machines = units, []
    for _ in range(rng.randint(2, 4) if small else rng.randint(3, 6)):
        machines.append([units, price])
        units, price = min(200000, units * 2), price * rng.choice([17, 19, 22, 26, 32]) // 10
    machines = [m for i, m in enumerate(machines) if i == 0 or m[0] > machines[i - 1][0]]
    rows, gb, pc = [[0, 0]], rng.choice([1, 2, 4]) if small else rng.choice([8, 16]), rng.randint(30, 55)
    for _ in range(rng.randint(1, 4) if small else rng.randint(3, 5)):
        rows.append([gb, pc])
        gb, pc = gb * 2, pc + max(1, (95 - pc) // 2)
    what = kind if kind != "mix" else rng.choice(["pages", "search", "writes", "lag"])
    share = {"pages": (150, 400, 0, 20, 0, 20), "search": (20, 60, 100, 300, 0, 25),
             "writes": (20, 100, 10, 80, 60, 200), "lag": (30, 150, 50, 200, 30, 70)}[what]
    su, wu = rng.randint(4, 15), rng.randint(2, 8)
    apply = rng.choice([20, 50, 100])
    need = {
        "pages": max(1, first * rng.randint(share[0], share[1]) // 100),
        "searches": min(20000, first * rng.randint(share[2], share[3]) // 100 // su),
        "writes": min(20000, first * rng.randint(share[4], share[5]) // 100 // wu),
        "search_units": su, "write_units": wu,
        "db_ms": rng.choice([3, 5, 8, 12]), "limit_ms": rng.choice([8, 12, 20, 40]),
        "apply_ms": apply, "lag_limit_ms": apply * rng.choice([13, 15, 20, 40]) // 10,
        "machines": machines, "hits": rows,
        "gb_price": rng.randint(8, 40) if small else rng.randint(2, 9) if rng.random() < 0.6 else rng.randint(10, 40),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 3000
    else:
        need["budget"] = low - 1 if rng.random() < 0.15 and low > 1 else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
