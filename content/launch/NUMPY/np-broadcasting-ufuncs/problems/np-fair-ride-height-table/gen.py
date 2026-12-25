import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi_dim, val, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    m = rng.randint(1, hi_dim)
    n = rng.randint(1, hi_dim)
    if kind == "square":
        n = m
    base = 100 if val < 50 else 0
    print(m, n)
    print(*[base + rng.randint(0, val) for _ in range(m)])
    low = [base + rng.randint(0, val) for _ in range(n)]
    if kind == "exact":
        high = low[:]
    elif kind == "open":
        high = [base + val] * n
    else:
        high = [base + rng.randint(0, val) for _ in range(n)]
    print(*low)
    print(*high)
