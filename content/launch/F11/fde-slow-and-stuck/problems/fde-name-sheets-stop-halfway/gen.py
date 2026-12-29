import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
some = ["Asha", "Imran", "Renée", "Lakshmi", "Joseph", "Zoya", "Hardeep", "Om", "Kavita", "Tenzin"]
print(t)
for _ in range(t):
    page = rng.randint(20, 60) if kind == "big" else rng.randint(1, 5)
    rows, k = [], 0
    while len(rows) < (n if kind == "big" else rng.randint(0, n)):
        k += 1
        size = {"one": n, "big": rng.randint(1, 900), "exact": page * rng.randint(1, 3)}.get(kind, rng.randint(1, 2 * page + 1))
        for _ in range(size):
            blank = rng.random() < {"blank": 0.4, "exact": 0.0}.get(kind, 0.08)
            rows.append(["W-" + str(k), rng.choice(["", " "]) if blank else rng.choice(some)])
    rows = rows[:n]
    parts, longest = [], rng.randint(30, 100) if kind == "big" else rng.randint(1, 5)
    while rows:
        cut = rng.randint(1, longest)
        parts.append(rows[:cut])
        rows = rows[cut:]
    print(json.dumps({"page": page, "parts": parts}))
