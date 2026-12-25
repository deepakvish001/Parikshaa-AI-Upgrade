import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
P = 998244353
hi = P - 1
if kind in ("tiny", "small", "wideL", "monic"):
    hi = 3 if kind == "tiny" else 9
f = [rng.randint(0, hi) for _ in range(n)]
g = [rng.randint(0, hi) for _ in range(m)]
g[0] = g[0] or 1
g[-1] = g[-1] or 1
K = n - m + 1
L = rng.randint(0, K)
if kind == "leftonly":
    L = K
if kind == "rightonly":
    L = 0
if kind in ("half", "small"):
    L = K // 2
if kind == "wideL":
    L = max(0, K - 1)
if kind == "monic":
    g[0] = g[-1] = 1
    L = min(1, K)
if kind == "sparse":
    g = [g[0]] + [0] * (m - 2) + [g[-1]]
if kind == "zero":
    f = [0] * n
print(n, m, L)
print(*f)
print(*g)
