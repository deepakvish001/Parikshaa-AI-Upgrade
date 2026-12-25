import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, limit, kind = A[1], A[2], A[3]
print(q, limit)
for _ in range(q):
    if kind == "edge":
        clothes = min(100, max(1, limit + rng.randint(-1, 1)))
    else:
        clothes = rng.randint(1, min(100, 2 * limit))
    cut = 1 if kind == "cut" else 0 if kind == "calm" else 1 if rng.randint(1, 4) == 1 else 0
    print(clothes, cut)
