import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "allold", "nonew", "none", "allhome"):
    n = rng.randint(1, 7)
    m = rng.randint(0, n)
    r = rng.randint(0, m)
    if kind == "allold":
        m = n
        r = rng.randint(0, n)
    elif kind == "nonew":
        m = n
        r = 0
    elif kind == "none":
        r = 0
    elif kind == "allhome":
        r = m
else:
    n = 10**6 - rng.randint(0, 50)
    if kind == "derange":
        m, r = n, 0
    elif kind == "half":
        m, r = n // 2, 1000
    elif kind == "long":
        m, r = n, 1
    elif kind == "nearly":
        m, r = n, n - 1
    else:
        m = rng.randint(n // 2, n)
        r = rng.randint(0, 5)
print(n, m, r)
