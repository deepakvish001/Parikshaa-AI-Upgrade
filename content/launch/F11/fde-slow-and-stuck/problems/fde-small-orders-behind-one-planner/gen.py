import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
small = ["Pillai", "Zoya", "Gill", "Bora", "José", "Rathore", "Om"]
print(t)
for _ in range(t):
    computers = rng.randint(1, 16 if n > 100 else 4)
    per = computers if rng.random() < 0.1 else rng.randint(1, max(1, computers - 1))
    span = {"rush": 3, "ties": 8}.get(kind, 3 * n)
    files = []
    for _ in range(n if n > 100 else rng.randint(0, n)):
        if rng.random() < (0.7 if kind in ("planner", "rush") else 0.3):
            files.append(["Rosewood Planners", rng.randint(0, max(1, span // 3)), rng.randint(5, 40)])
        else:
            files.append([rng.choice(small), rng.randint(0, span), rng.randint(1, 4)])
        if kind == "ties":
            files[-1][2] = rng.choice([1, 2, 2, 4])
    files.sort(key=lambda f: f[1])
    if kind == "long":
        files = [[w, min(100000, a * 9), min(5000, k * 37)] for w, a, k in files]
    print(json.dumps({"computers": computers, "per": per, "files": files}))
