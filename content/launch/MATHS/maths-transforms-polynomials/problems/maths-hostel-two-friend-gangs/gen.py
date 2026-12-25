import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 998244353
if kind == "zeros":
    g = [0] * n
elif kind == "ones":
    g = [1] * n
elif kind == "max":
    g = [M - 1] * n
elif kind == "small":
    g = [rng.randint(0, 3) for _ in range(n)]
elif kind == "sparse":
    g = [rng.choice([0, 0, 0, rng.randint(1, M - 1)]) for _ in range(n)]
elif kind == "graphs":
    g, e, step = [], 1, 1
    for m in range(1, n + 1):
        g.append(e)
        e = e * step % M
        step = step * 2 % M
elif kind == "leader":
    g = [pow(m + 1, m - 1, M) for m in range(1, n + 1)]
elif kind == "lone":
    g = [rng.randint(1, M - 1)] + [0] * (n - 1)
else:
    g = [rng.randint(0, M - 1) for _ in range(n)]
print(n)
print(*g)
