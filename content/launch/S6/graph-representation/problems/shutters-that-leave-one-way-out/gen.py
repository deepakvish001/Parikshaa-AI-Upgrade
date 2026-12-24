import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, mode = A[1], A[2], A[3]
print(n, q)
if mode == "fill":
    # open different shutters, so the open set keeps growing
    seen = []
    have = set()
    while len(seen) < q:
        u, v = rng.sample(range(1, n + 1), 2)
        if (min(u, v), max(u, v)) not in have:
            have.add((min(u, v), max(u, v)))
            seen.append((u, v))
    for u, v in seen:
        print(u, v)
else:
    for _ in range(q):
        u, v = rng.sample(range(1, n + 1), 2)
        print(u, v)
