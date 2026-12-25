import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, m, kind = A[1], A[2], A[3]


def isp(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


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


if n <= 12:
    p = rng.choice([2, 3, 5, 13, 31, 37, 61, 61, 73, 101, 181, 211, 211, 241])
    if kind in ("greedy", "dear"):
        p = rng.choice([31, 61, 211])
elif kind == "pow2":
    p = 998244353
elif kind == "bigprime":
    p = 999999937
else:
    k = 1
    while not isp(223092870 * k + 1):
        k += 1
    p = 223092870 * k + 1
qs = factors(p - 1)
g = 1
while p > 2 and any(pow(g, (p - 1) // q, p) == 1 for q in qs):
    g += 1
parts = []
for q in qs:
    f = q
    while (p - 1) % (f * q) == 0:
        f *= q
    parts.append((q, f))


def of_order(d):
    r = rng.randrange(1, d + 1)
    while math.gcd(r, d) != 1:
        r = rng.randrange(1, d + 1)
    return pow(g, (p - 1) // d * r, p)


def some_order(chance, lower):
    d = 1
    for q, f in parts:
        if rng.random() < chance:
            while rng.random() < lower and f > q:
                f //= q
            d *= f
    return d


gears, price, targets = [], [], []
for i in range(n):
    if kind == "random":
        gears.append(rng.randrange(1, p))
        price.append(rng.randint(1, 20))
    elif kind == "greedy":
        d = some_order(0.6, 0.2)
        size = sum(1 for q, f in parts if d % q == 0)
        gears.append(of_order(d))
        price.append(max(1, 10 * size + rng.randint(-6, 3)))
    elif kind == "dear":
        gears.append(of_order(some_order(0.3, 0.1)))
        price.append(rng.randint(10**9 - 5, 10**9))
    elif kind == "missing":
        d = some_order(0.5, 0.2)
        q, f = parts[-1] if parts else (1, 1)
        while d % q == 0 and q > 1:
            d //= q
        gears.append(of_order(d))
        price.append(rng.randint(1, 9))
    elif kind == "one":
        gears.append(1 if i % 2 else of_order(some_order(0.5, 0.5)))
        price.append(rng.randint(1, 3))
    else:
        gears.append(of_order(some_order(0.25 if n > 12 else 0.5, 0.5)))
        price.append(rng.randint(10**8, 10**9) if n > 12 else rng.randint(1, 12))
if kind in ("pow2", "bigprime", "primorial") and n > 100:
    for i in range(n):
        if rng.random() < 0.999:
            gears[i] = of_order(some_order(0.3, 0.8))
for j in range(m):
    if kind == "trivial":
        targets.append(1)
    elif kind in ("greedy", "dear"):
        targets.append(of_order(some_order(0.9, 0.05)))
    elif kind == "low":
        targets.append(of_order(some_order(0.5, 0.7)))
    else:
        targets.append(rng.randrange(1, p))
if kind in ("pow2", "bigprime", "primorial", "missing"):
    targets[-1] = g
print(p, n, m)
print(*gears)
print(*price)
print(*targets)
