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
    """The minute in which booking opens, in exact fractions."""
    servers, pool, cache = design["servers"], design["pool"], design["cache_s"]
    replicas, cores = design["replicas"], design["cores"]
    reads = Fraction(need["views"])
    if cache:
        reads = min(reads, Fraction(servers * need["pages"], cache))
    booking_work = need["bookings"] * need["write_ms"]
    # the machines with the reads are the busiest: the replicas, or the primary when it is alone
    work = booking_work + reads * need["read_ms"] / max(1, replicas)
    return {
        "server_busy": Fraction(need["views"] + need["bookings"], servers * need["server_rps"]),
        "open": servers * pool,
        "allowed": cores * need["core_conns"],
        "pool_busy": Fraction(booking_work, 1000 * servers * pool),
        "db_busy": work / (1000 * cores),
        "cost": servers * need["server_price"] + (1 + replicas) * cores * cores * need["core_price"],
        "changes": sum(design[name] != need["design"][name] for name in design),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (1, 60), "pool": (1, 50), "cache_s": (0, need["fresh_s"]), "replicas": (0, 8), "cores": (1, 64)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(75, 100)),
        ("connections", m["open"] <= m["allowed"] and m["pool_busy"] <= Fraction(80, 100)),
        ("database", m["db_busy"] <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
        ("changes", m["changes"] <= 3),
    ]


def cheapest(need, old, most):
    """The price and the design of the cheapest change of at most `most` numbers."""
    best = None
    writes = need["bookings"] * need["write_ms"]
    for s in range(1, 61):
        if (need["views"] + need["bookings"]) * 100 > 75 * s * need["server_rps"]:
            continue
        small = 1
        while writes > 800 * s * small:
            small += 1
        for c in sorted({old["cache_s"], need["fresh_s"]}):
            reads = min(Fraction(need["views"]), Fraction(s * need["pages"], c)) if c else need["views"]
            for p in sorted({old["pool"], small}):
                if p < small or p > 50:
                    continue
                for r in range(9):
                    work = writes + reads * need["read_ms"] / max(1, r)
                    k0 = max(int(-(-work // 700)), -(-s * p // need["core_conns"]))
                    for k in sorted({old["cores"], k0}):
                        d = {"servers": s, "pool": p, "cache_s": c, "replicas": r, "cores": k}
                        price = s * need["server_price"] + (1 + r) * k * k * need["core_price"]
                        if k0 <= k <= 64 and sum(d[n] != old[n] for n in d) <= most and (best is None or price < best[0]):
                            best = (price, d)
    return best


def spoil(d, need, name):
    v = d[name]
    if name == "servers":
        return rng.choice([max(1, v // 2), min(60, v + rng.randint(1, 2)), min(60, v * 2)])
    if name == "pool":
        return rng.choice([max(1, v // 2), min(50, v * 3 + 2), rng.randint(20, 50)])
    if name == "cache_s":
        return rng.choice([0, 0, 1, need["fresh_s"] // 2])
    if name == "replicas":
        return rng.choice([0, max(0, v - 1), min(8, v + rng.randint(1, 4))])
    return rng.choice([max(1, v // 2), min(64, v + rng.randint(1, 3)), min(64, v * 2)])


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    way = rng.choice(["reads", "writes", "servers"]) if kind in ("mix", "many") else kind
    write_ms = rng.choice([5, 10, 20, 40])
    read_ms = rng.choice([5, 10, 25]) if way == "reads" else rng.choice([1, 2, 5])
    server_rps = rng.choice([100, 200, 300] if small else [500, 800, 1500])
    load = server_rps * rng.randint(100, 450 if small else 1800) // 100
    writes = rng.randint(1, 5 if small else 14) * 1000 if way == "writes" else rng.randint(1, 3 if small else 7) * 700
    bookings = max(1, min(load // 2, writes // write_ms))
    need = {
        "views": load - bookings,
        "bookings": bookings,
        "server_rps": server_rps,
        "pages": rng.randint(5, 60) if small else rng.randint(50, 600),
        "fresh_s": rng.randint(2, 8) if small else rng.randint(3, 30),
        "read_ms": read_ms,
        "write_ms": write_ms,
        "core_conns": rng.choice([3, 5, 8] if small else [4, 8, 15]),
        "server_price": rng.randint(10, 60),
        "core_price": rng.randint(1, 6),
        "budget": 1,
    }
    any_old = {"servers": 1, "pool": 1, "cache_s": 0, "replicas": 0, "cores": 1}
    ideal = cheapest(need, any_old, 5)
    if ideal is None or (small and (ideal[0] > 12 * need["server_price"] or ideal[0] > 400 * need["core_price"])):
        continue
    old = dict(ideal[1])
    for name in rng.sample(sorted(old), rng.choice([4, 5]) if kind == "many" else rng.choice([2, 3, 3, 4, 4])):
        old[name] = spoil(old, need, name)
    three, free = cheapest(need, old, 3), cheapest(need, old, 5)
    if three is None or (three[1] == old and rng.random() < 0.9):
        continue
    if rng.random() < 0.28:
        # most of these would hold if a fourth number might change
        need["budget"] = rng.randint(free[0], three[0] - 1) if free[0] < three[0] else three[0] - 1
        if free[0] == three[0] and rng.random() < 0.6:
            continue
    else:
        need["budget"] = three[0] + three[0] * rng.choice([0, 0, 2, 5]) // 100
    need["design"] = old
    print(json.dumps(need))
    made += 1
