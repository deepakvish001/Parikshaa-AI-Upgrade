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
    """What the site does at its peak with this design. The numbers are exact fractions."""
    servers, gb, replicas = design["servers"], design["cache_gb"], design["replicas"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    from_cache = Fraction(need["reads"] * hit, 100)
    from_db = need["reads"] - from_cache
    server_busy = Fraction(need["reads"] + need["writes"], servers * need["server_rps"])
    db_busy = (from_db / max(1, replicas) + need["writes"]) / need["db_rps"]
    read_ms = None  # the database cannot keep up
    if db_busy < 1:
        read_ms = 2 + from_db * need["db_ms"] / (1 - db_busy) / need["reads"]
    cost = servers * need["server_price"] + gb * need["gb_price"] + replicas * need["replica_price"]
    return {"server_busy": server_busy, "db_busy": db_busy, "read_ms": read_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 500), "cache_gb": (0, 512), "replicas": (0, 50)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("database", m["db_busy"] <= Fraction(80, 100)),
        ("read_time", m["read_ms"] is not None and m["read_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    load = need["reads"] + need["writes"]
    servers = max(1, -(-load * 100 // (70 * need["server_rps"])))
    costs = []
    for gb, _ in need["hits"]:
        for replicas in range(51):
            design = {"servers": servers, "cache_gb": gb, "replicas": replicas}
            r = report({**need, "budget": 10**9}, design)
            if all(ok for _, ok in r):
                costs.append(simulate(need, design)["cost"])
                break
    return min(costs) if costs and servers <= 500 else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    db = rng.choice([500, 800, 1000, 2000] if small else [2000, 5000, 8000, 20000])
    rows, gb, pc = [[0, 0]], rng.choice([1, 2, 4]) if small else rng.choice([4, 8, 16]), rng.randint(35, 60)
    for _ in range(rng.randint(2, 5) if small else rng.randint(3, 6)):
        rows.append([gb, pc])
        gb, pc = gb * 2, pc + max(1, (97 - pc) // 2)
        if gb > (64 if small else 512) or pc > 99:
            break
    need = {
        "reads": rng.randint(200, 6000) if small else rng.randint(20000, 200000),
        "writes": min(5000, rng.randint(db // 4, db // 2) if kind == "writes" else rng.randint(0, db // 5)),
        "server_rps": rng.choice([400, 500, 900] if small else [1000, 2500, 4000]),
        "db_rps": db,
        "db_ms": rng.choice([4, 8, 10, 15]),
        "limit_ms": rng.choice([5, 8, 12, 20, 40]),
        "hits": rows,
        "server_price": rng.randint(2, 40),
        "gb_price": rng.randint(20, 90) if kind == "dear" else rng.randint(1, 12),
        "replica_price": rng.randint(30, 90),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 5000
    else:
        none = kind == "mix" and rng.random() < 0.2 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
