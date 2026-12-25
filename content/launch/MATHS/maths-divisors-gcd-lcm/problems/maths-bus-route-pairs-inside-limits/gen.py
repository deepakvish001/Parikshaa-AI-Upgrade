import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "tight", "bad"):
    g = rng.randint(1, 4)
    l = g * rng.choice([1, 6, 12, 30, rng.randint(1, 30)])
    if kind == "bad":
        l += rng.randint(0, 3)
    lo = rng.randint(1, 8)
    hi = rng.randint(lo, 70)
    if kind == "tight":
        lo, hi = rng.randint(1, 10), 0
        hi = lo + rng.randint(0, 25)
else:
    primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
    top = 10**12
    if kind == "many":
        g = 1
        l = 963761198400
        lo, hi = 1, top
    elif kind == "window":
        g = rng.choice([1, 2, 6])
        l = g * 160626866400
        lo = rng.randint(1, 1000)
        hi = rng.randint(10**7, 10**11)
    elif kind == "scaled":
        g = rng.randint(10**5, 10**6)
        n = 1
        while n * 37 * g <= top:
            n *= rng.choice(primes)
        l = g * n
        lo, hi = rng.randint(1, g), top
    elif kind == "prime":
        g = 1
        l = rng.choice([999999999989, 999999999961, 999983 * 999979])
        lo, hi = 1, top
    else:
        g = rng.randint(1, 50)
        l = g * rng.randint(1, top // g)
        lo, hi = rng.randint(1, 100), top
print(g, l, lo, hi)
