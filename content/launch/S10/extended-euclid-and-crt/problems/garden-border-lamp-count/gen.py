import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind in ("small", "common", "equal", "lamps"):
        a, b = rng.randint(1, 9), rng.randint(1, 9)
        if kind == "common":
            g = rng.randint(2, 4)
            a, b = g * rng.randint(1, 4), g * rng.randint(1, 4)
        if kind == "equal":
            b = a
        c = rng.randint(1, 200)
        if kind != "small":
            g = math.gcd(a, b)
            c = max(g, c // g * g)
        m = rng.randint(1, 8)
        if kind == "lamps":
            m = rng.choice([2, 4, 6, 8, 12])
        r = rng.randrange(m)
    else:
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        m = rng.randint(1, 10**9)
        c = 10**18 - rng.randint(0, 10**6)
        if kind == "tiny":
            a, b = rng.randint(1, 5), rng.randint(1, 5)
            m = rng.randint(1, 20)
        elif kind == "period":
            a, b = rng.randint(1, 100), rng.randint(1, 100)
        elif kind == "shared":
            a, b = 2 * rng.randint(1, 50) + 1, 2 * rng.randint(1, 50) + 1
            m = 2 * rng.randint(1, 5 * 10**8)
        g = math.gcd(a, b)
        c = c // g * g
        r = rng.randrange(m)
        if kind in ("big", "tiny", "period", "shared"):
            x = rng.randrange(c // a + 1)
            x -= x % (b // g)
            y = (c - a * x) // b
            if a * x + b * y == c:
                r = (x + y) % m
    print(a, b, c, m, r)
