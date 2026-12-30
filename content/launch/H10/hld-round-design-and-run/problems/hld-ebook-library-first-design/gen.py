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
    """The peak, with one app server and one file server down. A busy of None means that nobody is left."""
    servers, gb, files = design["servers"], design["cache_gb"], design["file_servers"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    requests = need["searches"] + need["opens"]
    mbps = Fraction(need["opens"] * (100 - hit), 100) * need["book_mb"] * 8
    server_busy = Fraction(requests, (servers - 1) * need["server_rps"]) if servers > 1 else None
    link_busy = mbps / ((files - 1) * need["link_mbps"]) if files > 1 else None
    disk_busy = Fraction(2 * need["books"] * need["book_mb"], files * need["disk_gb"] * 1000)
    cost = servers * (need["server_price"] + gb * need["gb_price"]) + files * need["file_price"]
    return {"server_busy": server_busy, "disk_busy": disk_busy, "link_busy": link_busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 100), "cache_gb": (0, 256), "file_servers": (1, 200)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] is not None and m["server_busy"] <= Fraction(75, 100)),
        ("disk", m["disk_busy"] <= 1),
        ("network", m["link_busy"] is not None and m["link_busy"] <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    costs = []
    servers = 2
    while servers < 100 and (need["searches"] + need["opens"]) * 100 > 75 * (servers - 1) * need["server_rps"]:
        servers += 1
    for gb, _ in need["hits"]:
        for files in range(2, 201):
            held = dict(report({**need, "budget": 10**9}, {"servers": servers, "cache_gb": gb, "file_servers": files}))
            if all(held.values()):
                costs.append(servers * (need["server_price"] + gb * need["gb_price"]) + files * need["file_price"])
                break
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    rows, gb, pc = [[0, 0]], rng.choice([1, 2, 4]) if small else rng.choice([4, 8, 16]), rng.randint(25, 55)
    for _ in range(rng.randint(2, 4) if small else rng.randint(3, 5)):
        rows.append([gb, pc])
        gb, pc = gb * 2, pc + max(1, (97 - pc) // rng.choice([2, 3]))
        if gb > (32 if small else 256) or pc > 99:
            break
    way = rng.choice(["disk", "hot", "even"]) if kind == "mix" else kind
    link = rng.choice([200, 500, 1000] if small else [1000, 2000, 5000])
    book_mb = rng.randint(2, 12)
    sent = rng.uniform(0.5, 5) if small else rng.uniform(4, 30)
    if way == "disk":
        sent /= 5
    disk = rng.choice([500, 1000, 2000] if small else [2000, 4000, 8000])
    kept = {"disk": rng.uniform(2, 7), "hot": rng.uniform(0.2, 2), "even": rng.uniform(1, 5)}[way] * (1 if small else 4)
    need = {
        "searches": rng.randint(100, 1500) if small else rng.randint(2000, 40000),
        "opens": max(1, min(5000, int(sent * link / book_mb / 8))),
        "server_rps": rng.choice([400, 500, 900] if small else [1500, 2500, 4000]),
        "books": max(1, min(10**6, int(kept * disk * 500 / book_mb))),
        "book_mb": book_mb,
        "disk_gb": disk,
        "link_mbps": link,
        "hits": rows,
        "server_price": rng.randint(8, 40),
        "gb_price": rng.randint(1, 6) if small or rng.random() < 0.5 else 1,
        "file_price": rng.randint(20, 90),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        continue
    none = rng.random() < 0.17
    need["budget"] = low - rng.randint(1, 3) if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
