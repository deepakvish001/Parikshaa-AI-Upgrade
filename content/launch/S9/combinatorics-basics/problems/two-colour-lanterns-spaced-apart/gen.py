import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    r, y = rng.randint(0, 3), rng.randint(0, 3)
    p, q = rng.randint(0, 3), rng.randint(0, 3)
elif kind == "noreds":
    r, y = 0, rng.randint(0, 4)
    p, q = rng.randint(0, 3), rng.randint(0, 2)
elif kind == "noyellows":
    r, y = rng.randint(0, 4), 0
    p, q = rng.randint(0, 2), rng.randint(0, 3)
elif kind == "free":
    r, y = rng.randint(1, n // 2), rng.randint(1, n // 2)
    p, q = 0, 0
elif kind == "full":
    r = rng.randint(1, n - 1)
    y = n - r
    p, q = rng.randint(0, 1), rng.randint(0, 1)
elif kind == "uneven":
    r, y = rng.randint(4, 5), 1
    p, q = 1, rng.randint(0, 4)
elif kind == "over":
    r, y = n, rng.randint(1, 3)
    p, q = 1, 1
elif kind == "large":
    r, y = 10**5, 10**5
    p, q = 0, 0
elif kind == "tight":
    r, y = 50000, 50000
    p, q = 2, 2
    n = 200000 + rng.randint(0, 100000)
elif kind == "apart":
    r, y = 100000, rng.randint(0, 3)
    p, q = 2, rng.randint(0, 100000)
elif kind == "big":
    r, y = 100000, 99999
    p, q = 300000, 300000
elif kind == "wrap":
    r, y = 100000, 100000
    p, q = 42950, 42950
else:
    r, y = rng.randint(30000, 100000), rng.randint(30000, 100000)
    p, q = rng.randint(0, 2), rng.randint(0, 2)
print(n, r, y, p, q)
