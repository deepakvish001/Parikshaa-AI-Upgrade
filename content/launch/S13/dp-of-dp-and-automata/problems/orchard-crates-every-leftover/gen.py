import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, k, n, kind = A[1], A[2], A[3], A[4]
top = 10 ** 9 // m
def size(r):
    return rng.randint(1, top - 1) * m + r
if kind == "small":
    out = [rng.randint(1, 2 * m) for _ in range(k)]
elif kind == "random":
    out = [size(rng.randrange(m)) for _ in range(k)]
elif kind == "same":
    r = rng.randrange(m)
    out = [size(r) for _ in range(k)]
elif kind == "divisor":
    parts = [g for g in range(2, m) if m % g == 0] or [m]
    out = [size(rng.randrange(0, m, rng.choice(parts))) for _ in range(k)]
elif kind == "mostly":
    parts = [g for g in range(2, m) if m % g == 0] or [m]
    g = rng.choice(parts)
    out = [size(rng.randrange(0, m, g)) for _ in range(k - 1)] + [size(1 % m)]
    rng.shuffle(out)
elif kind == "whole":
    out = [size(0) for _ in range(k - 1)] + [size(1 % m)]
elif kind == "evens":
    out = [2 * rng.randint(1, 5 * 10 ** 8) for _ in range(k)]
elif kind == "two":
    out = [size(rng.choice([1 % m, m - 1])) for _ in range(k)]
else:
    out = [size(i % m) for i in range(k)]
    rng.shuffle(out)
print(m, k, n)
print(*out)
