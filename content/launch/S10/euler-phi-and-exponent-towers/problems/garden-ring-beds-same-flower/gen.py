import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind, size = A[1], A[2], A[3]


def factors(x):
    out, d = [], 2
    while d * d <= x:
        if x % d == 0:
            out.append(d)
            while x % d == 0:
                x //= d
        d += 1
    if x > 1:
        out.append(x)
    return out


if size == "small":
    p, k = rng.choice([(3, 1), (3, 3), (3, 5), (3, 6), (5, 2), (5, 4), (7, 2), (7, 3), (11, 2), (13, 2), (31, 1), (61, 1), (211, 1), (19, 2)])
elif size == "prime":
    p, k = 999999937, 1
elif size == "three":
    p, k = 3, 18
elif size == "seven":
    p, k = 7, 10
elif size == "square":
    p, k = 31607, 2
else:
    p, k = 223092871, 1
    while len(factors(p)) != 1 or factors(p)[0] != p:
        p += 223092870
m = p ** k
phi = m // p * (p - 1)
qs = factors(phi)
g = 2
while any(pow(g, phi // q, m) == 1 for q in qs):
    g += 1
parts = []
for q in qs:
    f = q
    while phi % (f * q) == 0:
        f *= q
    parts.append((q, f))


def of_order(d):
    r = rng.randrange(1, d + 1)
    while math.gcd(r, d) != 1:
        r = rng.randrange(1, d + 1)
    return pow(g, phi // d * r, m)


def small_order():
    q, f = rng.choice(parts)
    while f > q and rng.random() < 0.5:
        f //= q
    return f


rules = []
grow = 1
for i in range(n):
    if kind == "random":
        a = rng.randrange(1, m)
        while a % p == 0:
            a = rng.randrange(1, m)
    elif kind == "pieces":
        a = of_order(small_order())
    elif kind == "grow":
        if i % max(1, n // 40) == 0:
            q, f = rng.choice(parts)
            if grow % f != 0:
                grow *= q
        a = of_order(grow)
    elif kind == "pside":
        d = 1
        for q, f in parts:
            if q == p:
                d = f
                while d > 1 and rng.random() < 0.4:
                    d //= p
        if rng.random() < 0.3:
            d *= rng.choice([1, 2])
        a = of_order(d)
    elif kind == "minus":
        a = rng.choice([1, m - 1])
    else:
        a = g
    rules.append(a)
print(p, k, n)
print(*rules)
