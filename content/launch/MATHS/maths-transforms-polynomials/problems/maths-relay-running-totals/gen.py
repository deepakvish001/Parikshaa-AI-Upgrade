import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, q, kind = A[1], A[2], A[3]
mod = 998244353
big = 10**18
points = arr(k + 1, 0, mod - 1)
if kind == "zero":
    points = [0] * (k + 1)
elif kind == "const":
    points = [rng.randint(0, mod - 1)] * (k + 1)
elif kind == "top":
    points = [mod - 1] * (k + 1)
elif kind == "tiny":
    points = arr(k + 1, 0, 3)
print(k, q)
print(*points)
for _ in range(q):
    if kind in ("small", "tiny", "const", "zero", "top"):
        l = rng.randint(1, 12)
        r = l + rng.randint(0, 12)
    elif kind == "one":
        l = r = rng.randint(1, 30)
    elif kind == "near":
        base = mod * rng.randint(1, 10**8)
        l = base - rng.randint(0, 5)
        r = base + rng.randint(0, 5)
    elif kind == "huge":
        l = rng.randint(1, big)
        r = rng.randint(l, big)
    else:
        l = rng.randint(1, 1000)
        r = big - rng.randint(0, 1000)
    print(l, r)
