import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        m = rng.randint(1, 15)
        a = rng.randint(0, 20)
        b = rng.randrange(m)
        lo = rng.randint(0, 20)
        hi = lo + rng.randint(0, 60)
    elif kind == "shared":
        g = rng.randint(2, 6)
        m = g * rng.randint(1, 8)
        a = g * rng.randint(1, 8)
        b = rng.choice([g * rng.randrange(m // g), rng.randrange(m)])
        lo = rng.randint(0, 10)
        hi = lo + rng.randint(0, 80)
    elif kind == "zero":
        m = rng.randint(1, 10)
        a = rng.choice([0, m, 2 * m])
        b = rng.choice([0, rng.randrange(m)])
        lo = rng.randint(0, 9)
        hi = lo + rng.randint(0, 30)
    elif kind == "huge":
        m = rng.randint(9 * 10**8, 10**9)
        a = rng.randint(1, 10**9)
        b = rng.randrange(m)
        lo = rng.randint(0, 10**11)
        hi = rng.randint(9 * 10**11, 10**12)
    elif kind == "power":
        g = 2 ** rng.randint(1, 20)
        m = g * (10**9 // g)
        a = g * rng.randint(1, 10**9 // g)
        b = g * rng.randrange(m // g)
        lo = 0
        hi = 10**12
    elif kind == "late":
        m = 10**9 - rng.randint(0, 5) * 2
        a = 1
        b = m - 1 - rng.randint(0, 100)
        lo = 0
        hi = 10**12
    else:
        m = 10**9
        a = rng.choice([0, 10**9, 2 * rng.randint(1, 10**8)])
        b = rng.choice([0, 1, 999999999])
        lo = 0
        hi = 10**12
    print(a, b, m, lo, hi)
