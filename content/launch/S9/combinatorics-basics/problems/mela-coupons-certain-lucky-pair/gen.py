import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "any":
    n = rng.randint(1, n)
    m = rng.randint(1, 9)
elif kind == "bigm":
    n = rng.randint(1, n)
    m = rng.randint(n, 2 * n + 2)
elif kind == "even":
    n = rng.randint(2, n)
    m = 2 * rng.randint(1, 5)
elif kind == "multiple":
    m = rng.randint(1, 7)
    n = m * rng.randint(1, max(1, n // m))
elif kind == "huge":
    n = rng.randint(n // 2, n)
    m = rng.randint(900000, 10**6)
elif kind == "hugeeven":
    n = rng.randint(n // 2, n)
    m = 2 * rng.randint(450000, 500000)
elif kind == "nearm":
    m = n
    n = rng.randint(m // 2, 2 * m)
elif kind == "modzero":
    m = 2
    n = 2 * 1000000007 * rng.randint(10**7, 4 * 10**8) + rng.randint(0, 1)
elif kind in ("one", "two"):
    n = 10**18
    m = 1 if kind == "one" else 2
elif kind == "top":
    n = 10**18
    m = 10**6 - A[0] % 2
else:
    m = 10**6
    n = 10**18 - rng.randint(0, 10**6)
print(n, m)
