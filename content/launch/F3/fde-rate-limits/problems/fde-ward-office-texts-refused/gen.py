import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limit = rng.randint(1, 4 if n <= 40 else 40)
    k = rng.randint(0, n)
    if kind == "edge":
        times = [60 * rng.randint(1, 5) + rng.choice([-10, -3, -2, -1, 0, 0, 1, 2, 30, 59]) for _ in range(k)]
    elif kind == "crowd":
        times = [rng.randint(55, 65) + 60 * rng.randint(0, 2) for _ in range(k)]
    elif kind == "far":
        times = [rng.randint(0, 1000000) for _ in range(k)]
    else:
        times = [rng.randint(0, 20 + 4 * n) for _ in range(k)]
    print(json.dumps({"limit": limit, "times": sorted(times)}))
