import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
rich = 963761198400
if kind == "small":
    m = rng.randint(1, 60)
    steps = arr(n, 1, 80)
elif kind == "coprime":
    m = rng.choice([30, 210, 72, 100, 1])
    pool = [d for d in range(2, m + 1) if m % d == 0] or [1]
    steps = [rng.choice(pool) for _ in range(n)]
elif kind == "whole":
    m = rich
    steps = [m] * n if m * 1 <= 10**12 else [1] * n
elif kind == "rich":
    m = rich
    pool = [p * q for p in (16, 9, 25, 7, 11, 13) for q in (17, 19, 23, 64, 81)]
    steps = [rng.choice(pool) * rng.choice([1, 2, 3, 5]) for _ in range(n)]
elif kind == "large":
    m = rich
    steps = arr(n, 1, 10**12)
elif kind == "prime":
    m = 999999999989
    steps = [rng.choice([m, 10**12, 2, 3]) for _ in range(n)] if n < 5 else [m] * (n - 1) + [rng.randint(1, m - 1)]
elif kind == "square":
    m = 999983 * 999983
    steps = [999983 * rng.randint(1, 10**6) for _ in range(n)]
else:
    m = 2**39
    steps = [2 ** rng.randint(20, 39) * rng.choice([1, 3, 5]) % (10**12) or 1 for _ in range(n)]
    steps = [min(s, 10**12) for s in steps]
print(m, n)
print(*steps)
