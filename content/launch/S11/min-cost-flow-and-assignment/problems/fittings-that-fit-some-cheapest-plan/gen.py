import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 3
if kind == "binary":
    top = 1
if kind in ("big", "biground"):
    top = 1000
g = [arr(n, 0, top) for i in range(n)]
if kind == "flat":
    g = [[5] * n for i in range(n)]
if kind == "sum":
    x, y = arr(n, 0, 400), arr(n, 0, 400)
    g = [[x[i] + y[j] for j in range(n)] for i in range(n)]
if kind in ("round", "biground", "chain", "broken"):
    base = 900 if kind == "biground" else 9
    g = [[base] * n for i in range(n)]
    p, q = rng.sample(range(n), n), rng.sample(range(n), n)
    for k in range(n):
        g[p[k]][q[k]] = 0
        if kind != "chain" or k + 1 < n:
            g[p[k]][q[(k + 1) % n]] = 0
    if kind == "broken" and n > 2:
        g[p[0]][q[1]] = base
if kind == "blocks":
    g = [[0 if i // 4 == j // 4 else (0 if i < j else 7) for j in range(n)] for i in range(n)]
if kind == "upper":
    g = [[0 if j >= i else 1 for j in range(n)] for i in range(n)]
if kind == "distinct":
    g = [[(i + 1) * (j + 1) % 1001 for j in range(n)] for i in range(n)]
print(n)
for row in g:
    print(*row)
