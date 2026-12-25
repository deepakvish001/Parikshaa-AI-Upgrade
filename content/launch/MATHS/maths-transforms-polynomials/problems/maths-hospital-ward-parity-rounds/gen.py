import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
P = 998244353
hi = P - 1
if kind in ("tiny", "zeros"):
    hi = 2
if kind in ("small", "far", "ones"):
    hi = 999
f0 = rng.randint(0, hi)
g = [rng.randint(0, hi) for _ in range(n)]
e = [rng.randint(0, hi) for _ in range(n)]
if kind == "zeros":
    f0 = 0
if kind == "far":
    g = [0] * n
    g[-1] = rng.randint(1, hi)
    g[n // 2] = rng.randint(1, hi)
    g[0] = 1
    f0 = f0 or 1
if kind == "ones":
    g = [1] * n
if kind == "big":
    f0 = P - 1
    g = [P - 1 - rng.randint(0, 2) for _ in range(n)]
    e = [P - 1 - rng.randint(0, 2) for _ in range(n)]
print(n, f0)
print(*g)
print(*e)
