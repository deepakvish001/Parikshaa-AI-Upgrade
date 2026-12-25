import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
if kind == "big":
    c = rng.randint(1, 3)
    low = [rng.randint(0, 1) for _ in range(n)]
    s = min(200000, sum(low) + n * c // 2)
elif kind == "wide":
    c = 200000
    low = [0] * n
    s = top
else:
    c = rng.randint(0, top)
    low = [rng.randint(0, top) for _ in range(n)]
    base = sum(low)
    if kind == "exact":
        s = base
    elif kind == "full":
        s = base + n * c
    elif kind == "over":
        s = base + n * c + rng.randint(1, 3)
    elif kind == "under":
        s = max(0, base - rng.randint(1, 3))
    elif kind == "zeroc":
        c = 0
        s = base + rng.choice([0, 0, 1])
    elif kind == "near":
        s = base + max(0, n * c - rng.randint(0, 2))
    else:
        s = base + rng.randint(0, n * c)
if s > 200000:
    low = [0] * n
    s = min(n * c, 200000)
print(n, s, c)
print(*low)
