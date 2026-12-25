import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
big = kind in ("big", "bills")
s = 10**9 if big else 0 if kind == "empty" else rng.randint(1, 30)
print(s, t)
for i in range(t):
    r = 2 if kind == "bills" else 1 if kind in ("tight", "empty", "exact") else rng.choice([1, 1, 2, 3])
    k = 8 if kind in ("big", "bills", "tight") else rng.randint(1, 8)
    if r == 1:
        w = rng.randint(10**7, 3 * 10**8) if big else rng.choice([1, 2, 3, 5]) if kind != "exact" else 1
        print(1, k, w)
    elif r == 2:
        hi = 10**9 if big else 20
        print(2, k, *[rng.randint(1, hi) for _ in range(k)])
    else:
        print(3, rng.randint(10**8, 10**9) if big else rng.randint(1, 15))
