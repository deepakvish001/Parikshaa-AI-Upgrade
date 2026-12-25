import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd
kind = A[1]
if kind in ("small", "share", "same", "multiple", "tiny"):
    if kind == "share":
        g = rng.randint(2, 5)
        a, b = g * rng.randint(1, 5), g * rng.randint(1, 5)
    elif kind == "same":
        a = b = rng.randint(1, 8)
    elif kind == "multiple":
        a = rng.randint(1, 5)
        b = a * rng.randint(2, 5)
        if rng.random() < 0.5:
            a, b = b, a
    else:
        a, b = rng.randint(1, 12), rng.randint(1, 12)
    if kind == "tiny":
        L = rng.randint(1, 20) * a
        R = L + rng.randint(0, 2)
    else:
        L = rng.randint(1, 40)
        R = L + rng.randint(0, 120)
elif kind == "large":
    a, b = rng.randint(1, 10**6), rng.randint(1, 10**6)
    L = rng.randint(1, 1000)
    R = 10**12 - rng.randint(0, 10**6)
elif kind == "bigcommon":
    g = rng.randint(1000, 5000)
    a, b = g * rng.randint(100, 199), g * rng.randint(100, 199)
    L = rng.randint(1, 10**9) * 1
    R = 10**12 - rng.randint(0, 10**6)
elif kind == "coprime":
    a, b = 10**6, 999999
    L = a * rng.randint(1, 100)
    R = 10**12 - rng.randint(0, 100)
else:
    a, b = 10**6 - rng.randint(0, 3), 10**6 - rng.randint(4, 9)
    L = a * b
    R = L
print(L, R, a, b)
