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
    if kind == "max":
        m = n = hi_dim
    print(m, n)
    lo = val * 9 // 10 if kind in ("max", "big") else 0
    for _ in range(m):
        print(*[rng.randint(lo, val) for _ in range(n)])
    print(*[rng.randint(lo, val) for _ in range(n)])
    print(*[rng.randint(0, val if kind != "max" else 100000) for _ in range(m)])
