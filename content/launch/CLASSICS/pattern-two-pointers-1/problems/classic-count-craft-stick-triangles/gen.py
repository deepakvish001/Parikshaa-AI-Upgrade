import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 6)
elif kind == "mid":
    a = arr(n, 1, 30)
elif kind == "wide":
    a = arr(n, 1, 10**9)
elif kind == "same":
    a = [rng.randint(1, 10**9)] * n
elif kind == "max":
    a = [10**9] * n
elif kind == "high":
    a = arr(n, 10**9 - 5, 10**9)
elif kind == "double":
    a = [rng.choice([1, 2, 4, 8]) for _ in range(n)]
elif kind == "flat":
    a = [rng.choice([3, 5, 8, 13]) * 1000 for _ in range(n)]
else:
    a = [2 ** (i % 30) for i in range(n)]
    rng.shuffle(a)
print(n)
print(*a)
