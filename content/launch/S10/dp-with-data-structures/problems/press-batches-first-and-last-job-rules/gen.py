import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "free":
    a, b = [1] * n, [n] * n
elif kind == "loose":
    a = [rng.choice([1, 1, 1, 2]) for _ in range(n)]
    b = [rng.randint(max(1, n // 2), n) for _ in range(n)]
elif kind == "tight":
    a = [rng.randint(1, min(3, n)) for _ in range(n)]
    b = [rng.randint(1, min(4, n)) for _ in range(n)]
elif kind == "exact":
    k = min(n, rng.randint(1, 3))
    a, b = [k] * n, [k] * n
elif kind == "small":
    a = [rng.randint(1, min(3, n)) for _ in range(n)]
    b = [rng.randint(min(2, n), n) for _ in range(n)]
elif kind == "long":
    a = [rng.randint(1, max(1, n // 4)) for _ in range(n)]
    b = [n] * n
else:
    a, b = arr(n, 1, n), arr(n, 1, n)
print(n)
print(*a)
print(*b)
