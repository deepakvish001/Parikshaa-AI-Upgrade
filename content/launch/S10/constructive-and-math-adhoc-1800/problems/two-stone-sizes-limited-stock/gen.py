import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("small", "tight", "common", "none"):
    n = rng.randint(1, 8)
    a = rng.randint(1, 12)
    b = rng.randint(1, 12)
    p = rng.randint(0, 9)
    s = rng.randint(0, 9)
    if kind == "tight":
        p = rng.randint(0, 2)
        s = rng.randint(0, 2)
    if kind == "common":
        g = rng.randint(2, 4)
        a, b = g * rng.randint(1, 5), g * rng.randint(1, 5)
    if kind == "none":
        p, s = 0, rng.randint(0, 3)
    loads = [rng.randint(1, 60) for _ in range(n)]
else:
    n = 85000
    p = s = 10**9
    a, b = 99991, 99990
    loads = arr(n, 1, 10**9)
    if kind == "rand":
        a, b = rng.randint(1, 100000), rng.randint(1, 100000)
        p, s = rng.randint(0, 10**9), rng.randint(0, 10**9)
    elif kind == "big":
        loads = arr(n, 999000000, 10**9)
    elif kind == "unit":
        a, b = 1, 100000
    elif kind == "unitb":
        a, b = 100000, 1
    elif kind == "tiny":
        a, b = 2, 3
        p = s = 1000
        loads = arr(n, 1, 5005)
    elif kind == "limit":
        a, b = 100000, 99999
        p = s = 20000
    elif kind == "same":
        a = b = 100000
        loads = [100000 * rng.randint(1, 10000) for _ in range(n)]
    elif kind == "small":
        a, b = 3, 5
print(len(loads), a, b, p, s)
print(*loads)
