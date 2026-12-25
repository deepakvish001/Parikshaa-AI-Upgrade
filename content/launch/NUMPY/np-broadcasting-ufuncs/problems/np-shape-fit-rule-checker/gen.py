import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, maxk, kind = A[1], A[2], A[3]
print(t)
big = 10**9
for _ in range(t):
    k = rng.randint(0, maxk)
    l = rng.randint(0, maxk)
    n = max(k, l)
    pool = [0, 1, 2, 3] if kind != "big" else [1, big, big - 1, 7]
    full = [rng.choice(pool) for _ in range(n)]
    a = full[n - k:]
    b = full[n - l:]
    a = [1 if rng.random() < 0.3 else v for v in a]
    b = [1 if rng.random() < 0.3 else v for v in b]
    if kind == "wild" or (rng.random() < 0.25 and b):
        if kind == "wild":
            a = [rng.choice(pool) for _ in range(k)]
            b = [rng.choice(pool) for _ in range(l)]
        else:
            b[rng.randrange(len(b))] = rng.choice(pool)
    if kind == "zero":
        a = [0 if rng.random() < 0.4 else v for v in a]
        b = [1 if rng.random() < 0.5 else v for v in b]
    print(len(a), *a)
    print(len(b), *b)
