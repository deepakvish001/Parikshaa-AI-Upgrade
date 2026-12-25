import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
def shifted(v):
    r, x = rng.randrange(n), rng.randrange(m)
    return [(v[(i + r) % n] + x) % m for i in range(n)]
if kind == "match":
    a = arr(n, 0, m - 1)
    b = shifted(a)
elif kind == "random":
    a, b = arr(n, 0, m - 1), arr(n, 0, m - 1)
elif kind == "periodic":
    p = rng.choice([d for d in range(1, min(n, 6) + 1) if n % d == 0])
    base = arr(p, 0, m - 1)
    a = [base[i % p] for i in range(n)]
    b = shifted(a)
elif kind == "flat":
    a = [rng.randrange(m)] * n
    b = [rng.randrange(m)] * n
elif kind == "spoil":
    a = arr(n, 0, min(1, m - 1))
    b = shifted(a)
    i = rng.randrange(n)
    b[i] = (b[i] + 1) % m
elif kind == "almostflat":
    # one odd lantern in each: every turn but one fails late
    a = [0] * n
    a[n - 1] = 1 % m
    b = [rng.randrange(m)] * n
    b[0] = (b[0] + 2) % m
elif kind == "onespot":
    a = [0] * n
    a[rng.randrange(n)] = 1 % m
    b = shifted(a)
elif kind == "stairs":
    s = rng.randrange(m)
    a = [(i * s) % m for i in range(n)]
    b = shifted(a)
elif kind == "mirror":
    a = arr(n, 0, m - 1)
    b = a[::-1]
elif kind == "rotate":
    a = arr(n, 0, m - 1)
    r = rng.randrange(n)
    b = [a[(i + r) % n] for i in range(n)]
print(n, m)
print(*a)
print(*b)
