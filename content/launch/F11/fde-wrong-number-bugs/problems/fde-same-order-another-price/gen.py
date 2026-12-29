import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
branches = ["Haldwani", "Mukteshwar", "Kathgodam", "Bhowali", "Ramgarh", "Lalkuan"]
print(t)
for _ in range(t):
    zones = {b: rng.choice(["plain", "hills"] if kind != "zones" else ["plain", "hills", "metro"]) for b in rng.sample(branches, rng.randint(1, 6 if kind != "days" else 2))}
    items = rng.sample(["C1", "C11", "B1", "B11", "R7"], 3) if kind != "codes" else ["C1", "C11"]
    sizes = rng.sample([500, 1500, 100, 1100], 2) if kind != "codes" else [500, 1500]
    holes = 0.45 if kind == "holes" else 0.12
    book = [[i, s, z, w, 100 * rng.randint(5, 900)] for i in items for s in sizes for z in sorted(set(zones.values())) for w in (False, True) if rng.random() > holes]
    orders = []
    for k in range(rng.randint(0, n)):
        day = "2026-03-%02d" % rng.choice([12, 13, 14, 15, 16])
        lines = [{"item": rng.choice(items), "size": rng.choice(sizes), "qty": rng.randint(1, 60)} for _ in range(rng.randint(1, 4))]
        orders.append({"no": 101 + k, "branch": rng.choice(sorted(zones)), "day": day, "lines": lines})
    print(json.dumps({"zones": zones, "book": book, "orders": orders}))
