import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    top = 1000 if kind == "large" else rng.choice([4, 10, 100])
    m = rng.randint(n // 2 if kind == "large" else 0, n)
    marked = []
    for _ in range(m):
        s = rng.randint(0, top)
        p = s / top if kind != "weak" else 0.3
        marked.append([s, rng.random() < p])
    wrong, miss = rng.choice([(1, 1), (5, 1), (2, 1), (1, 3), (3, 2), (100, 1), (1, 100), (7, 7)])
    asks = []
    for _ in range(rng.randint(0, 20 if kind == "large" else 4)):
        ids = rng.sample(range(1, 99), rng.randint(0, 20 if kind == "large" else 5))
        near = sorted({s for s, _ in marked}) or [top]
        asks.append([["PEN/%d" % i, rng.choice(near) if rng.random() < 0.5 else rng.randint(0, top)] for i in ids])
    print(json.dumps({"marked": marked, "wrong_cost": wrong, "miss_cost": miss, "asks": asks, "most": rng.randint(1, 10 if kind == "large" else 3)}))
