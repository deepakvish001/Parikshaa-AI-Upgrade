import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    k = rng.randint(1, 3)
    a = arr(n, 1, 4)
elif kind == "tight":
    k = rng.randint(1, max(1, n - 1))
    top = rng.randint(1, 3)
    a = [top if rng.random() < 0.7 else rng.randint(1, top) for _ in range(n)]
elif kind == "one":
    k = 1
    a = arr(n, 1, 3)
elif kind == "random":
    k = rng.randint(1, 100)
    a = arr(n, 1, big)
elif kind == "huge":
    k = 1
    a = [big] * n
elif kind == "tie":
    k = n - 1
    a = [big] * n
elif kind == "fit":
    k = n
    a = [big] * n
elif kind == "tall":
    k = 1000
    a = [big] + arr(n - 1, 1, 1000)
else:
    k = n // 3
    a = [big if i % 2 == 0 else big - 1 for i in range(n)]
print(n, k)
print(*a)
