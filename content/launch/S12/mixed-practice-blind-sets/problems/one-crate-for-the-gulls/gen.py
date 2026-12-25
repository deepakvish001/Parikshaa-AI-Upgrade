import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, 10**6)
elif kind == "small":
    a = arr(n, 1, 6)
elif kind == "same":
    a = [rng.randint(1, 10**6)] * n
elif kind == "multiples":
    a = [m * rng.randint(1, 10**6 // m) for _ in range(n)]
elif kind == "ones":
    a = [1] * n
elif kind == "two":
    x, y = rng.randint(1, 40), rng.randint(1, 40)
    a = [rng.choice([x, y]) for _ in range(n)]
elif kind == "rare":
    a = [m] * n
    a[n // 2] = m + 1
else:
    a = [m * rng.randint(1, 100) + 1 for _ in range(n)]
    a[0] = m
print(n, m)
print(*a)
