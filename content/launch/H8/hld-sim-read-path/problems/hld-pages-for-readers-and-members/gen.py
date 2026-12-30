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
    """One second of the site at its peak. The numbers are exact fractions."""
    servers, workers = design["servers"], design["workers"]
    used = workers * need["worker_mb"]
    free = max(0, need["ram_mb"] - used)
    percent = max(p for mb, p in need["hits"] if mb <= free)
    hits = Fraction(need["public"] * percent, 100)
    misses = need["public"] - hits
    work_ms = hits * need["hit_ms"] + misses * need["miss_ms"] + need["members"] * need["member_ms"]
    busy = work_ms / (servers * workers * 1000)
    member_ms = need["member_ms"] / (1 - busy) if busy < 1 else None  # None: they wait for ever
    queries = misses + need["members"] * need["member_queries"]
    return {"used_mb": used, "busy": busy, "queries": queries, "member_ms": member_ms, "cost": servers * need["server_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "workers": (1, 64)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("memory", m["used_mb"] <= need["ram_mb"]),
        ("workers", m["busy"] <= Fraction(70, 100)),
        ("database", m["queries"] <= need["db_limit"]),
        ("member_time", m["member_ms"] is not None and m["member_ms"] <= need["member_limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best = None
    for workers in range(1, 65):
        if best == 1:
            break
        # fewer servers than the best so far, or this number of workers is of no use
        low, high = 1, 200 if best is None else best - 1
        base = {**need, "budget": 10**9}
        if not all(ok for _, ok in report(base, {"servers": high, "workers": workers})):
            continue
        while low < high:
            mid = (low + high) // 2
            if all(ok for _, ok in report(base, {"servers": mid, "workers": workers})):
                high = mid
            else:
                low = mid + 1
        best = high
    return None if best is None else best * need["server_price"]


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    ram = rng.choice([2048, 4096] if small else [4096, 8192, 16384])
    rows, mb, pc = [[0, 0]], ram // rng.choice([16, 32]), rng.randint(35, 60)
    for _ in range(rng.randint(2, 5)):
        rows.append([mb, pc])
        mb, pc = mb * 2, pc + max(1, (97 - pc) * rng.randint(30, 60) // 100)
        if mb > ram or pc > 99:
            break
    public = rng.randint(200, 2500) if small else rng.randint(4000, 40000)
    members = min(5000, max(1, public * (rng.randint(8, 20) if kind == "members" else rng.randint(1, 8)) // 100))
    member_ms = rng.choice([80, 120, 200, 300])
    queries = rng.randint(1, 6)
    need = {
        "public": public,
        "members": members,
        "ram_mb": ram,
        "worker_mb": rng.choice([64, 100, 128, 200]) if small else rng.choice([128, 200, 256]),
        "hits": rows,
        "hit_ms": rng.randint(2, 8),
        "miss_ms": rng.choice([40, 60, 90, 120]),
        "member_ms": member_ms,
        "member_queries": queries,
        "db_limit": members * queries + max(1, public * (rng.randint(8, 30) if kind == "database" else rng.randint(15, 90)) // 100),
        "member_limit_ms": member_ms * rng.choice([105, 130, 160, 200, 250, 400]) // 100,
        "server_price": rng.randint(20, 90),
        "budget": 1,
    }
    if rng.random() < 0.04:
        need["member_limit_ms"] = member_ms
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.85:
            continue
        need["budget"] = 2000
    else:
        none = rng.random() < 0.1 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
