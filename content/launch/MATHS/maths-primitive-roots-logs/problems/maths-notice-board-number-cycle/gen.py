import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    if kind == "tiny":
        a, m = rng.randint(1, 40), rng.randint(1, 60)
    elif kind == "powers":
        q = rng.choice([2, 3, 5])
        m = q ** rng.randint(1, 7) * rng.choice([1, 7, 11])
        a = q ** rng.randint(1, 3) * rng.choice([1, 13, 7])
    elif kind == "one":
        a, m = rng.randint(1, 50), rng.choice([1, 1, 2, 4])
    elif kind == "unit":
        a, m = rng.choice([1, 1, 10**9]), rng.randint(1, 500)
    elif kind == "large":
        a, m = rng.randint(1, 10**9), rng.randint(1, 10**9)
    elif kind == "longperiod":
        a, m = rng.choice([5, 7, 10, 11, 13]), rng.choice([999999937, 999999929, 999999893])
    elif kind == "longtail":
        q = rng.choice([2, 3])
        e = 29 if q == 2 else 18
        a, m = q * rng.choice([1, 5, 7]), q ** e
    else:
        a = rng.choice([10**9, 2 * 3 * 5 * 7 * 11, 2])
        m = rng.choice([10**9, 2**29, 2 * 499999993, 3**18])
    print(a, m)
