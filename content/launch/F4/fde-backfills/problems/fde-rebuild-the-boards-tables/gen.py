import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def month(k):
    return "%04d-%02d" % (k // 12, k % 12 + 1)


print(t)
names = ["use", "bills", "arrears", "losses", "feeder", "subsidy", "theft", "peak", "circle", "chairman", "solar", "notices"]
raws = ["readings", "payments", "tariff", "meters"]
for _ in range(t):
    raw = raws[:rng.randint(1, 4)]
    makes = rng.sample(names, rng.randint(1, n))
    jobs = []
    for i, name in enumerate(makes):
        reads = set()
        for _ in range(rng.randint(1, 3)):
            source = rng.choice(makes[:i] + raw[:2] if i and rng.random() < 0.8 else raw)
            reads.add((source, rng.choice([0, 0, 0, 0, 1, 1, 2, 12])))
        if rng.random() < (0.5 if kind == "carry" else 0.15):
            reads.add((name, rng.choice([1, 1, 1, 2, 3])))
        if kind == "loop" and rng.random() < 0.2:
            reads.add((rng.choice(makes), rng.choice([0, 0, 1])))
        jobs.append({"makes": name, "reads": [{"table": a, "ago": b} for a, b in sorted(reads)][:5]})
    if kind == "straight":
        pass
    else:
        rng.shuffle(jobs)
    start = rng.randint(2022, 2024) * 12 + rng.randint(0, 11)
    long = rng.randint(1, 36 if n > 8 else 7)
    loaded = {}
    for r in rng.sample(raw, rng.randint(1, len(raw))):
        k = min(long, rng.choice([1, 1, 2, 3, 12]))
        loaded[r] = [month(start + i) for i in sorted(rng.sample(range(long), k))]
    print(json.dumps({"jobs": jobs, "loaded": loaded, "last": month(start + long - 1)}))
