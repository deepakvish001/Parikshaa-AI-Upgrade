import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
k = min(k, n)
if kind == "all":
    k = n
if kind == "one":
    k = 1
top = 100
if kind == "small":
    top = 4
g = [arr(n, 0, top) for i in range(n)]
if kind == "two":
    g = [[rng.choice((1, 100)) for j in range(n)] for i in range(n)]
if kind == "flat":
    g = [[100] * n for i in range(n)]
if kind == "trap":
    p = rng.sample(range(n), n)
    q = rng.sample(range(n), n)
    g = [[rng.randint(60, 100) for j in range(n)] for i in range(n)]
    for i in range(n):
        g[i][p[i]] = rng.randint(40, 45)
        g[i][q[i]] = 90 if i == 0 else rng.randint(0, 5)
if kind == "rank":
    g = [[min(100, (i + 1) * (j + 1) * 100 // (n * n) + rng.randint(0, 3)) for j in range(n)] for i in range(n)]
print(n, k)
for row in g:
    print(*row)
