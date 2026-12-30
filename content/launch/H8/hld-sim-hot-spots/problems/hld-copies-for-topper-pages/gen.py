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
    """The load and the memory of every node at the peak, with this design."""
    nodes, hot, copies = design["nodes"], design["hot"], design["copies"]
    load, memory = [0] * nodes, [0] * nodes
    for place, (page, rps, mb) in enumerate(need["pages"]):
        own = copies if place < hot else 1
        share = -(-rps // own)  # rounded up
        for k in range(own):
            node = (page + k) % nodes
            load[node] += share
            memory[node] += mb
    correct_ms = (copies if hot > 0 else 1) * need["write_ms"]
    cost = nodes * need["node_price"] + hot * (copies - 1) * need["copy_price"]
    return {"load": load, "memory": memory, "correct_ms": correct_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"nodes": (1, 24), "hot": (0, len(need["pages"])), "copies": (1, 12)}):
        return [("design", False)]
    if design["copies"] > design["nodes"]:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", max(m["load"]) * 100 <= 75 * need["node_rps"]),
        ("memory", max(m["memory"]) <= need["node_mb"]),
        ("fresh", m["correct_ms"] <= need["fresh_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best = None
    pages = need["pages"]
    free = {**need, "budget": 10**9}
    reads = sum(p[1] for p in pages)
    for nodes in range(1, 25):
        if reads * 100 > 75 * need["node_rps"] * nodes:
            continue
        for copies in range(1, min(12, nodes) + 1):
            if copies * need["write_ms"] > need["fresh_ms"]:
                break
            for hot in range(len(pages) + 1 if copies > 1 else 1):
                cost = nodes * need["node_price"] + hot * (copies - 1) * need["copy_price"]
                if best is not None and cost >= best:
                    break
                if all(ok for _, ok in report(free, {"nodes": nodes, "hot": hot, "copies": copies})):
                    best = cost
                    break
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made, nones = 0, 0
while made < t:
    small = size == "small"
    count = rng.randint(3, 7) if small else rng.randint(15, 30)
    node_rps = rng.choice([400, 1000, 2000] if small else [2000, 5000, 8000])
    top = node_rps * (rng.randint(40, 100) if kind == "flat" else rng.randint(80, 260)) // 100
    steep = rng.choice([1, 2, 3])
    rows = sorted((max(1, top * rng.randint(70, 100) // (100 + i * 40 * steep)) for i in range(count)), reverse=True)
    ids = rng.sample(range(1, 10000), count)
    mbs = [rng.choice([10, 20, 30, 40, 60]) for _ in rows]
    write_ms = rng.choice([5, 10, 20, 40])
    need = {
        "pages": [[a, b, c] for a, b, c in zip(ids, rows, mbs)],
        "node_rps": node_rps,
        "node_mb": max(max(mbs), sum(mbs) * rng.choice([30, 45, 60, 100]) // 100) if kind != "tight" else max(max(mbs), sum(mbs) * rng.choice([18, 25, 35]) // 100),
        "write_ms": write_ms,
        "fresh_ms": write_ms * rng.choice([2, 3, 4, 6, 9]) + rng.randint(0, write_ms - 1),
        "node_price": rng.randint(30, 90),
        "copy_price": rng.randint(40, 90) if kind == "flat" else rng.randint(1, 25),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if nones >= max(1, t // 6) or rng.random() < 0.7:
            continue
        nones += 1
        need["budget"] = 5000
    else:
        cut = rng.random() < 0.1
        need["budget"] = low - 1 if cut else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
