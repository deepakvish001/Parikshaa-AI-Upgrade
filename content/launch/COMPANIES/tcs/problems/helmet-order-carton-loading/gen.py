import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == 'loop':
    n = rng.randint(49 * 10**8, 5 * 10**9)
    print(n, 10**6, 1, rng.randint(999000, 999999), 5 * 10**9, rng.randint(0, 9))
elif kind == 'big':
    print(rng.randint(9*10**8, 10**9), rng.randint(9*10**5, 10**6), rng.randint(1, 50), rng.randint(5*10**8, 10**9), rng.randint(0, 10**9), rng.randint(0, 10**9))
elif kind == 'huge':
    k = rng.randint(1, 1000)
    print(10**9, 10**6, k, rng.randint(1, k * 10**6), rng.choice([0, 1, 10**9]), rng.choice([0, 10**9]))
elif kind == 'wide':
    print(rng.randint(1, 10**9), rng.randint(1, 10**6), rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(0, 10**9), rng.randint(0, 10**9))
else:
    k = rng.randint(1, 8)
    s = rng.randint(1, 9)
    n = rng.randint(1, 40)
    c = max(1, k * s + rng.randint(-10, 4))
    m = rng.randint(0, 12)
    f = rng.randint(0, 30)
    if kind == 'nolimit':
        m = 50
        f = 0
    elif kind == 'tight':
        m = rng.randint(0, 2)
    elif kind == 'exact':
        n = k * rng.randint(1, 8)
    elif kind == 'fee':
        f = rng.randint(20, 120)
    elif kind == 'over':
        n = k * rng.randint(1, 6) + max(1, k - 1)
        m = 20
    print(n, s, k, c, m, f)
