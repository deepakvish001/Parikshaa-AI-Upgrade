import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, k, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    per_minute = rng.choice([1, 6, 7, 20, 45, 59, 61, 90, 100, 150, 200]) if kind != "wide" else rng.randint(1, 10000)
    size = rng.choice([1, 2, 3, 5, 10, 30]) if kind != "wide" else rng.randint(1, 10000)
    now, asks = 0, []
    for _ in range(rng.randint(1, k) if k <= 60 else rng.randint(k // 2, k)):
        if kind == "steady":
            now += 1
            n = 1
        elif kind == "full":
            now += rng.choice([0, 1, 1, 2, 60 * size // per_minute + 1, 61 * size // per_minute + 2])
            n = rng.choice([1, 1, 2, size, size])
        elif kind == "wide":
            now += rng.choice([0, 1, 1, 2, 5, 37, 60])
            n = rng.choice([1, max(1, per_minute // 60), max(1, per_minute // 50), rng.randint(1, size), size, min(10000, size + 1)])
        else:
            now += rng.choice([0, 0, 1, 1, 1, 2, 3, 10, 30, 60])
            n = rng.choice([1, 1, 1, 2, 3, size, size + 1])
        asks.append([min(now, 1000000), n])
    print(json.dumps({"size": size, "per_minute": per_minute, "asks": asks}))
