import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
m = 11 if kind == "full" else rng.randint(1, 3)
pool = ["ravi", "om", "jai", "dev", "sam"]
print(n, m, q)
print(*[0 if kind == "zero" else 6 if kind in ("six", "full", "totals") else rng.randint(0, 6) for _ in range(n)])
print(*[rng.choice(pool) for _ in range(m)])
versions = 1
heavy = 0
for _ in range(q):
    if kind == "totals":
        t = rng.choice([2, 2, 3])
    else:
        t = rng.choice([1, 2, 3, 4, 5, 6, 7])
    if t >= 5:
        if heavy >= 40:
            t = 2
        else:
            heavy += 1
    v = rng.randint(1, versions)
    i = rng.randrange(n)
    x = rng.randint(0, 6)
    if t == 1:
        print(1, v, i)
    elif t == 2:
        print(2, v)
    elif t == 3:
        print(3, i, x)
    elif t == 4:
        print(4, v, i, x)
    elif t == 5:
        print(5, v, rng.choice(pool))
    elif t == 6:
        print(6)
        versions += 1
    else:
        print(7, v, i, x)
        versions += 1
