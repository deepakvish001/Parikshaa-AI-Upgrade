import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

t, kind = A[1], A[2]


def unit(m):
    while True:
        a = rng.randint(1, m - 1)
        if math.gcd(a, m) == 1:
            return a


print(t)
for i in range(t):
    if kind in ("tiny", "ones", "absent", "narrow"):
        m = rng.randint(2, 30)
    elif kind == "medium":
        m = rng.randint(2, 200)
    elif kind == "large":
        m = rng.randint(10**8, 10**9)
    elif kind == "primes":
        m = rng.choice([999999937, 999999929, 999999893, 1000000000, 999950884])
    else:
        m = rng.choice([999999937, 999999929, 999999893, 999999000])
    a = unit(m)
    if kind == "primes" and i % 2 == 0:
        a = 1 if i % 4 == 0 else m - 1
    if kind == "power":
        a = unit(m)
        b = pow(a, rng.randint(m - 1000, m), m)
    elif kind == "absent":
        b = rng.choice([0, rng.randint(0, m - 1)])
    elif kind == "ones":
        b = 1 % m
    else:
        b = pow(a, rng.randint(0, m), m) if rng.random() < 0.8 else rng.randint(0, m - 1)
    if kind in ("tiny", "ones", "absent", "medium"):
        low = rng.randint(0, 100)
        high = low + rng.randint(0, 300)
    elif kind == "narrow":
        low = rng.randint(0, 40)
        high = low + rng.randint(0, 3)
    else:
        low = rng.choice([0, rng.randint(0, 10**15), 10**15 - rng.randint(0, 10**9)])
        high = rng.choice([10**15, rng.randint(low, 10**15)])
    print(a, b, m, low, high)
