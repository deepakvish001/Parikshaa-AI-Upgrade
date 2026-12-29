import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limit = rng.randint(1, 6) if n <= 40 else rng.randint(5, 30)
    kept = rng.randint(0, limit) if kind != "kept" else rng.randint((limit + 1) // 2, limit)
    late = rng.choice([0, 1, 5, 10, 20, 60]) if kind != "old" else rng.choice([0, 0, 5])
    patience = rng.choice([1, 20, 45, 60, 90, 200, 600]) if kind != "old" else rng.choice([5, 10, 30, 50, 61])
    top = rng.choice([30, 90, 200]) if n <= 40 else 600
    k = rng.randint(1, n) if n <= 40 else rng.randint(n // 2, n)
    share = rng.choice([0.2, 0.5, 0.7])
    times = [rng.randint(0, top) if rng.random() < 0.6 else rng.choice([0, 0, 30, 49, 50, 55, 59, 60]) for _ in range(k)]
    if kind == "old":
        times = [x if rng.random() < 0.6 else min(600, rng.choice(times) + patience) for x in times]
    jobs, c = [], [0, 0]
    for x in sorted(times):
        caller = rng.random() < share
        c[caller] += 1
        jobs.append({"at": x, "id": ("C%d" if caller else "N%d") % c[caller], "kind": "caller" if caller else "notice"})
    print(json.dumps({"limit": limit, "kept": kept, "late": late, "patience": patience, "jobs": jobs}))
