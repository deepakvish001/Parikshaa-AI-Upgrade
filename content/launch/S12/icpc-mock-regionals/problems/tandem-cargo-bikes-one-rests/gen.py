import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 8)
elif kind == "two":
    a = [rng.choice([3, 7]) for _ in range(n)]
elif kind == "same":
    a = [5] * n
elif kind == "wide":
    a = arr(n, 1, 10**6)
elif kind == "mirror":
    total = 1000000
    half = arr(n // 2, 1, total // 2 - 1)
    a = half + [total - x for x in half] + [rng.randint(1, 10**6)]
    rng.shuffle(a)
elif kind == "outlier":
    a = arr(n - 1, 500000, 500020) + [rng.choice([1, 10**6])]
    rng.shuffle(a)
else:
    a = [rng.randint(1, 10) * 100000 for _ in range(n)]
print(n)
print(*a)
