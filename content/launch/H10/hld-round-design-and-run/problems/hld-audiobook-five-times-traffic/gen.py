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
    """The library after the growth, in exact fractions."""
    chunk, gb = design["chunk_s"], design["edge_gb"]
    listeners = 5 * need["listeners"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    requests = Fraction(listeners, chunk)
    mbps = Fraction(listeners * need["kbps"], 1000) * (1 + Fraction(chunk, 2 * need["sitting_s"]))
    wait = Fraction(hit * need["near_ms"] + (100 - hit) * need["far_ms"], 100)
    return {
        "server_busy": requests / (design["servers"] * need["server_rps"]),
        "shard_busy": requests / (design["shards"] * need["save_rps"]),
        "file_busy": mbps * (100 - hit) / 100 / (design["file_servers"] * need["file_mbps"]),
        "start_ms": wait + Fraction(1000 * chunk * need["kbps"], need["line_kbps"]),
        "cost": need["fixed"] + gb * need["gb_price"] + design["servers"] * need["server_price"]
        + design["shards"] * need["shard_price"] + design["file_servers"] * need["file_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"chunk_s": (2, 30), "edge_gb": (0, 1000), "servers": (1, 500), "shards": (1, 200), "file_servers": (1, 500)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("shards", m["shard_busy"] <= Fraction(70, 100)),
        ("files", m["file_busy"] <= Fraction(80, 100)),
        ("start", m["start_ms"] <= need["start_ms"]),
        ("cost", m["cost"] <= 2 * need["bill"]),
    ]


def up(a, b):
    return max(1, -(-a // b))


def parts(need, people, chunk, percent):
    """The fewest servers, shards and file servers for so many people."""
    asked = Fraction(people * 100, chunk * 70)
    sent = Fraction(people * need["kbps"] * (100 - percent), 100000) * (1 + Fraction(chunk, 2 * need["sitting_s"])) * Fraction(100, 80)
    return [up(asked, need["server_rps"]), up(asked, need["save_rps"]), up(sent, need["file_mbps"])]


def starts(need, chunk, percent):
    wait = Fraction(percent * need["near_ms"] + (100 - percent) * need["far_ms"], 100)
    return wait + Fraction(1000 * chunk * need["kbps"], need["line_kbps"]) <= need["start_ms"]


def price(need, counts, gb):
    a, b, c = counts
    return a * need["server_price"] + b * need["shard_price"] + c * need["file_price"] + gb * need["gb_price"]


def cheapest(need, rows, chunks):
    costs = []
    for chunk in chunks:
        for gb, percent in rows:
            if starts(need, chunk, percent):
                counts = parts(need, 5 * need["listeners"], chunk, percent)
                if counts[0] <= 500 and counts[1] <= 200 and counts[2] <= 500:
                    costs.append(price(need, counts, gb))
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    way = rng.choice(["saves", "audio", "short"]) if kind == "mix" else kind
    rows, gb, pc = [[0, 0]], rng.choice([2, 3, 5]) if small else rng.choice([10, 20, 40]), rng.randint(35, 60)
    for _ in range(rng.randint(1, 3) if small else rng.randint(3, 5)):
        rows.append([gb, pc])
        gb, pc = gb * 2, pc + max(1, (98 - pc) // rng.choice([2, 3]))
        if gb > (12 if small else 1000) or pc > 99:
            break
    chunk = rng.randint(2, 6)
    need = {
        "listeners": rng.randint(30, 150) if small else rng.randint(2000, 20000),
        "kbps": rng.choice([32, 48, 64, 96]),
        "sitting_s": rng.randint(60, 150) if way == "short" else rng.randint(300, 2400),
        "server_rps": rng.choice([50, 100, 200] if small else [500, 1000, 2000]),
        "save_rps": rng.choice([50, 80, 100] if small else [200, 400, 800]),
        "file_mbps": rng.choice([20, 30, 60] if small else [400, 800, 2000]),
        "line_kbps": rng.choice([400, 800, 1500]),
        "near_ms": rng.randint(20, 120),
        "far_ms": rng.randint(300, 1200),
        "start_ms": rng.randint(8, 40) * 100,
        "hits": rows,
        "server_price": rng.randint(5, 30),
        "shard_price": rng.randint(40, 120) if way == "saves" else rng.randint(20, 60),
        "file_price": rng.randint(20, 50) if way == "saves" else rng.randint(40, 120),
        "gb_price": rng.randint(6, 25) if small else rng.randint(1, 6),
        "fixed": 0,
        "bill": 1,
        "today": {},
    }
    if not starts(need, chunk, 0):
        continue
    now = parts(need, need["listeners"], chunk, 0)
    now[rng.randrange(3)] += rng.randint(0, 1)
    low, old = cheapest(need, rows, range(2, 31)), cheapest(need, rows[:1], [chunk])
    spare = low * rng.choice([0, 0, 2, 5]) // 100
    if rng.random() < 0.17:
        spare = -rng.randint(1, 3)
    # 2 * (fixed + today) = fixed + low + spare: the cost that never changes makes twice the bill just enough, or just not
    fixed = low + spare - 2 * price(need, now, 0)
    if fixed < 0 or (old is not None and old <= low + max(spare, 0)):
        continue
    need["fixed"], need["bill"] = fixed, fixed + price(need, now, 0)
    need["today"] = {"chunk_s": chunk, "edge_gb": 0, "servers": now[0], "shards": now[1], "file_servers": now[2]}
    print(json.dumps(need))
    made += 1
