import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, kind, v = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    a, b = arr(n, 1, v), arr(m, 1, v)
elif kind == "equal":
    a, b = [v] * n, [v] * m
elif kind == "multi":
    g = rng.randint(2, 6)
    a = [g * rng.randint(1, max(1, v // g)) for _ in range(n)]
    b = [g * rng.randint(1, max(1, v // g)) for _ in range(m)]
elif kind == "coprime":
    a = [2 ** rng.randint(0, 16) for _ in range(n)]
    b = [3 ** rng.randint(0, 10) for _ in range(m)]
elif kind == "divisors":
    ds = [d for d in range(1, v + 1) if v % d == 0]
    a = [rng.choice(ds) for _ in range(n)]
    b = [rng.choice(ds) for _ in range(m)]
print(n, m, q)
print(*a)
print(*b)
ks = [rng.randint(1, n * m) for _ in range(q)]
if q >= 2:
    ks[0], ks[1] = 1, n * m
print(*ks)
