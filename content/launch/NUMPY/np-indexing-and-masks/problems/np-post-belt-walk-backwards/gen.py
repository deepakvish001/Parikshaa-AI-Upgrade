import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("full", "start", "one") else rng.randint(1, top)
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    k = rng.randint(1, max(1, (r - l) + 2))
    if kind == "start":
        l = 1
        k = rng.randint(1, 4)
    if kind == "one":
        l, r, k = 1, n, 1
    if kind == "exact":
        k = rng.randint(1, 3)
        l = rng.randint(1, n)
        r = l + k * rng.randint(0, (n - l) // k)
    print(n, l, r, k)
    print(*arr(n, 0, 99))
