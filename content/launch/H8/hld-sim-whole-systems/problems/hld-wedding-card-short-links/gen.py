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
    """How busy each part is at its worst over the day, as exact fractions."""
    servers, gb, shards = design["servers"], design["cache_gb"], design["shards"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    server_busy = shard_busy = Fraction(0)
    links = 0  # new links in one day
    for hours, reads, writes in need["day"]:
        hits = Fraction(reads * hit, 100)
        requests = reads - hits + writes
        units = hits + requests * need["miss_units"]
        server_busy = max(server_busy, units / (servers * need["server_units"]))
        shard_busy = max(shard_busy, requests / (shards * need["shard_rps"]))
        links += hours * 3600 * writes
    disk_full = Fraction(links * need["keep_days"] * need["link_bytes"], shards * need["shard_gb"] * 10**9)
    cost = servers * need["server_price"] + gb * need["gb_price"] + shards * need["shard_price"]
    return {"server_busy": server_busy, "shard_busy": shard_busy, "disk_full": disk_full, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "cache_gb": (0, 256), "shards": (1, 64)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("shards", m["shard_busy"] <= Fraction(80, 100)),
        ("disk", m["disk_full"] <= Fraction(75, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    most = {**need, "budget": 10**9}
    costs = []
    for gb, _ in need["hits"]:
        # one measure with one server and one shard gives the number of each
        m = simulate(most, {"servers": 1, "cache_gb": gb, "shards": 1})
        servers = max(1, -(-m["server_busy"] * 10 // 7))
        shards = max(1, -(-m["shard_busy"] * 10 // 8), -(-m["disk_full"] * 4 // 3))
        design = {"servers": int(servers), "cache_gb": gb, "shards": int(shards)}
        if all(ok for _, ok in report(most, design)):
            costs.append(simulate(need, design)["cost"])
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    parts = rng.randint(2, 4) if small else rng.randint(3, 6)
    cuts = sorted(rng.sample(range(1, 24), parts - 1))
    hours = [b - a for a, b in zip([0] + cuts, cuts + [24])]
    top = rng.randint(200, 5000) if small else rng.randint(15000, 200000)
    write_top = max(1, top // rng.choice([10, 20, 40, 100]))
    day = [[h, top * rng.randint(3, 100) // 100, min(5000, write_top * rng.randint(3, 100) // 100)] for h in hours]
    rows, gb, pc = [[0, 0]], rng.choice([1, 2, 4]) if small else rng.choice([4, 8, 16]), rng.randint(35, 65)
    for _ in range(rng.randint(1, 4) if small else rng.randint(2, 5)):
        rows.append([gb, pc])
        gb, pc = gb * 2, pc + max(1, (98 - pc) // 2)
        if gb > (32 if small else 256) or pc > 99:
            break
    heavy = kind == "disk" or (kind == "mix" and rng.random() < 0.3)
    need = {
        "day": day,
        "hits": rows,
        "server_units": rng.choice([1000, 1500, 2000] if small else [4000, 6000, 10000]),
        "miss_units": rng.randint(2, 6),
        "shard_rps": rng.choice([500, 800, 1200] if small else [4000, 6000, 10000]),
        "shard_gb": rng.choice([50, 100, 200] if small else [500, 1000, 2000]),
        "link_bytes": rng.choice([200, 300, 500]),
        "keep_days": rng.choice([365, 700, 1000]) if heavy else rng.choice([7, 30, 90]),
        "server_price": rng.randint(10, 40),
        "gb_price": rng.randint(20, 60) if kind == "dear" else rng.randint(4, 15),
        "shard_price": rng.randint(30, 120),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 5000
    else:
        none = rng.random() < 0.15 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 4]) // 100
    if small and need["budget"] > 1500 and low is not None:
        continue
    print(json.dumps(need))
    made += 1
