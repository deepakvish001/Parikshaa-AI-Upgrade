import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 0, n + 2)
elif kind == "zero":
    a = [0] * n
elif kind == "huge":
    a = [10**6] * n
elif kind == "equal":
    v = rng.randint(0, n + 1)
    a = [v] * n
elif kind == "two":
    a = [rng.choice([0, max(1, n // 2)]) for _ in range(n)]
elif kind == "exact":
    k = rng.randint(1, n)
    a = arr(n - k, 0, k - 1) if k > 0 else []
    a = a + [k] * k
elif kind == "ramp":
    a = list(range(n))
elif kind == "low":
    a = arr(n, 0, 3)
elif kind == "one":
    a = [0] * (n - 1) + [10**6]
elif kind == "shift":
    a = list(range(1, n + 1))
else:
    a = arr(n, 0, 10**6)
a.sort()
print(n)
print(*a)
