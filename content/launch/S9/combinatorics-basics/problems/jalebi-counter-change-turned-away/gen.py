import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "rand":
    n = rng.randint(0, n)
    m = rng.randint(0, m)
    f = rng.randint(0, 3)
elif kind == "manytwenty":
    n = rng.randint(0, 3)
    m = rng.randint(m // 2, m)
    f = rng.randint(0, 2)
elif kind == "equal":
    n = rng.randint(1, n)
    m = n
    f = rng.randint(0, 1)
elif kind == "drawer":
    n = rng.randint(0, n)
    m = rng.randint(0, m)
    f = rng.choice([max(0, m - 1), m, m + 1, 10**9, max(0, m - 2)])
elif kind == "large":
    n = rng.randint(n // 2, n)
    m = rng.randint(m // 2, m)
    f = rng.randint(0, 50)
else:
    f = 0 if kind == "exact" else m - 1 if kind == "lastone" else 10**9 if kind == "rich" else m // 2
print(n, m, f)
