import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("full", "jump", "edge", "big") else rng.randint(1, top)
    lo = rng.randint(3, 8)
    hi = lo + rng.randint(0, 4)
    step = rng.randint(1, 5)
    w = arr(n, 0, 15)
    if kind == "jump":
        step = hi - lo + rng.randint(2, 6)
    if kind == "edge":
        w = arr(n, lo - 1, hi + 1)
    if kind == "big":
        lo, hi, step = 500000, 500000, 1000000
        w = arr(n, 0, 1000000)
    print(n, lo, hi, step)
    print(*w)
