import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
if kind == "row":
    n = 1
if kind == "col":
    m = 1
if kind == "swap":
    n, m = m, n
k = rng.randint(1, 4)
if kind == "one":
    k = 1
if kind == "none":
    k = n * m + 1
if kind == "last":
    k = n * m
if kind == "big":
    k = rng.randint(1, 3)
print(n, m, k)
top = 10**6 if kind in ("big", "one") else 20
for _ in range(n):
    print(*arr(m, 0, top))
