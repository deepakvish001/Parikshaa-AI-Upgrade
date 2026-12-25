import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
a = [rng.randrange(m) for _ in range(n)]
if kind == "top":
    a = [m - 1 - rng.randrange(min(m, 3)) for _ in range(n)]
d = [0] * n
if kind != "zero":
    for _ in range(n):
        j = rng.randrange(1, n - 1)
        t = rng.randrange(m)
        d[j - 1] += t
        d[j] -= 2 * t
        d[j + 1] += t
b = [(x + y) % m for x, y in zip(a, d)]
def bump(p, v):
    b[p] = (b[p] + v) % m
if kind == "one":
    bump(rng.randrange(n), rng.randrange(1, m))
elif kind == "top":
    bump(n - 1 - rng.randrange(2), rng.randrange(1, m))
elif kind == "first":
    bump(0, rng.randrange(1, m))
elif kind == "two":
    p, q = rng.sample(range(n), 2)
    bump(p, rng.randrange(1, m))
    bump(q, rng.randrange(1, m))
elif kind == "many":
    g = rng.choice([x for x in (2, 4, 5, 8, 10) if m % x == 0] or [1])
    bump(rng.randrange(n), m // g)
elif kind == "balanced":
    p = rng.randrange(n - 1)
    v = rng.randrange(1, m)
    bump(p, v)
    bump(p + 1, m - v)
elif kind == "random":
    b = [rng.randrange(m) for _ in range(n)]
print(n, m)
print(*a)
print(*b)
