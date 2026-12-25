import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "ground", "start", "low", "even", "high", "over", "flat"):
    n = rng.randint(0, 14)
    h = rng.randint(0, 6)
    a = rng.randint(0, h)
    b = rng.randint(0, h)
    if kind == "ground":
        a = b = 0
    elif kind == "start":
        a = h
    elif kind == "low":
        h = rng.randint(1, 3)
        a, b = rng.randint(0, h), rng.randint(0, h)
    elif kind == "even":
        b = a
        n = 2 * rng.randint(0, 7)
    elif kind == "high":
        h = rng.randint(7, 20)
        a = rng.randint(0, h)
        b = rng.randint(0, h)
    elif kind == "over":
        h = rng.randint(0, 4)
        a, b = rng.randint(0, 6), rng.randint(0, 6)
    elif kind == "flat":
        h = rng.randint(0, 1)
        a, b = rng.randint(0, h), rng.randint(0, h)
    if kind not in ("any", "over") and (n + b - a) % 2:
        n += 1
else:
    n = 10**6 - 2 * rng.randint(0, 5)
    a = b = 0
    h = 1
    if kind == "one":
        h = 1
        b = 0
    elif kind == "two":
        h = rng.randint(2, 4)
    elif kind == "root":
        h = rng.randint(900, 1500)
        a = rng.randint(0, 900)
        b = a + 2 * rng.randint(-10, 0)
        b = max(b, a % 2)
    elif kind == "far":
        h = 10**6
        a = rng.randint(0, 100)
        b = a + 2 * rng.randint(0, 100)
    elif kind == "tall":
        h = 10**6
        a = 10**6
        b = 10**6 - 2 * rng.randint(0, 100)
    elif kind == "half":
        h = rng.randint(400000, 500000)
        a = b = h - 2 * rng.randint(0, 100)
    elif kind == "straight":
        a = 0
        b = n
        h = n
print(n, a, b, h)
