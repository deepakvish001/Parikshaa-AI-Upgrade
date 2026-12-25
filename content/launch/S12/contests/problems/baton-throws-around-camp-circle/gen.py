import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n_max, kind, m = A[1], A[2], A[3]
if kind == "tiny":
    n = rng.randint(1, n_max)
    m = rng.randint(1, m)
    a = arr(m, 0, 2 * n_max)
elif kind == "smooth":
    n = rng.choice([6, 12, 24, 30, 36, 48, 60])
    d = rng.choice([x for x in range(1, n + 1) if n % x == 0])
    m = rng.randint(2, m)
    a = arr(m - 1, 0, n)
    a.append((d - sum(a)) % n)
elif kind == "twins":
    n = rng.randint(2, n_max)
    base = arr(rng.randint(1, 3), 0, n - 1)
    a = [rng.choice(base) for _ in range(rng.randint(2, m))]
elif kind == "full":
    n = 10**12
    a = arr(m, 0, 10**12)
elif kind == "bigg":
    n = 10**12
    g = rng.choice([500000, 999983, 1000000, 2**12, 5**12])
    while n % g:
        g = rng.choice([500000, 1000000, 2**12, 5**12])
    a = arr(m - 1, 0, 10**12)
    a.append((g - sum(a)) % n)
elif kind == "collide":
    n = 10**12
    g = 1000
    a = [rng.randint(0, 10**8) * g + rng.choice([0, 1, 7]) for _ in range(m - 1)]
    a.append((g - sum(a)) % n)
elif kind == "zeros":
    n = 10**12
    a = [0] * m
elif kind == "round":
    n = 999999999989 if n_max % 2 else 10**12
    a = arr(m - 1, 0, 10**12)
    a.append((-sum(a)) % n)
elif kind == "half":
    n = 10**12
    a = [n // 2] * m
else:
    n = 10**12
    a = [n - 1] * m
print(n, len(a))
print(*a)
