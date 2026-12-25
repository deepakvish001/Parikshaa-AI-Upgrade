import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind in ("small", "ties"):
    k = rng.choice([x for x in range(1, n + 1) if n % x == 0])
    j = rng.randint(1, k)
    w = arr(n, 1, 9) if kind == "small" else [rng.choice([2, 7]) for _ in range(n)]
elif kind == "random":
    k = rng.choice([2, 4, 5, 10, 100])
    j = rng.randint(1, k)
    w = arr(n, 1, big)
elif kind == "huge":
    k, j = 1, 1
    w = [big] * n
elif kind == "one":
    k = n
    j = rng.randint(1, n)
    w = arr(n, 1, big)
elif kind == "desc":
    k, j = 5, 3
    w = sorted(arr(n, 1, big), reverse=True)
else:
    k, j = 2, 1
    w = arr(n, big - 1000, big)
print(n, k, j)
print(*w)
