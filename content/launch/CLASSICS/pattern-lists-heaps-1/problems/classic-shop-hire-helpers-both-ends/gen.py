import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    k = rng.randint(1, n)
    c = rng.randint(1, max(1, n // 2))
    v = arr(n, 1, 9)
elif kind == "two":
    k = rng.randint(1, n)
    c = rng.randint(1, n)
    v = [rng.choice([3, 5]) for _ in range(n)]
elif kind == "all":
    k = n
    c = rng.randint(1, n)
    v = arr(n, 1, 6)
elif kind == "random":
    k = rng.randint(n // 2, n)
    c = rng.randint(1, n // 3)
    v = arr(n, 1, 10**6)
elif kind == "rising":
    k, c = n, n // 2
    v = sorted(arr(n, 1, 10**6))
elif kind == "falling":
    k, c = n, n // 2
    v = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "rich":
    k, c = n, n // 2
    v = [10**6] * n
elif kind == "equal":
    k, c = n * 3 // 4, n // 3
    v = [77] * n
else:
    k, c = n, n // 2
    v = arr(n, 900000, 10**6)
print(n, k, c)
print(*v)
