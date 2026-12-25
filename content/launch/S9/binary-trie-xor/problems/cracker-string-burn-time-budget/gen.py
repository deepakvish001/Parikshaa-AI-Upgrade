import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "allfit":
    c = arr(n, 0, 10**6)
    t = arr(n, 1, 100)
    T = 10**9
elif kind == "none":
    c = arr(n, 0, 20)
    t = arr(n, 5, 9)
    T = 4
elif kind == "one":
    c = arr(n, 0, 10**6)
    t = [1000] * n
    T = 1000
elif kind == "half":
    c = arr(n, 0, 10**6)
    t = arr(n, 1, 3)
    T = n
elif kind == "far":
    w = max(2, n // 100)
    c = [rng.randrange(1, 1000) for _ in range(n)]
    c[0] = 524288
    c[n // 2] = 262144
    t = [1] * n
    T = w
elif kind == "exact":
    k = rng.randint(1, 4)
    c = arr(n, 0, 63)
    t = [2] * n
    T = 2 * k
elif kind == "spiky":
    c = arr(n, 0, 31)
    t = [rng.choice([1, 1, 1, 9]) for _ in range(n)]
    T = rng.randint(3, 8)
else:
    c = arr(n, 0, 7 if kind == "tiny" else 10**6)
    t = arr(n, 1, 6)
    T = rng.randint(1, 3 * n)
print(n, T)
print(*c)
print(*t)
