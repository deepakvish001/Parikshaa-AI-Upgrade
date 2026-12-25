import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, c = A[1], A[2], A[3]
if kind == "rand":
    a, v = arr(n, -c, c), arr(n, 1, c)
elif kind == "unit":
    a, v = arr(n, -c, c), [1] * n
elif kind == "pos":
    a, v = arr(n, 1, c), arr(n, 1, c)
elif kind == "neg":
    a, v = arr(n, -c, 0), arr(n, 1, c)
elif kind == "drift":
    a, v = [min(x, 10**4) for x in arr(n, -c, c + c // 5 + 1)], arr(n, 1, c)
elif kind == "big":
    a, v = [10**4] * n, [rng.randint(1, c) for _ in range(n)]
elif kind == "trap":
    # a heavy noisy block has the largest sum, a small clean spike scores more
    k = max(1, n // 2)
    a = [c] * k + [-10**4] * max(1, min(n - k - 1, 5 + k * c // 10**4)) + [rng.randint(c // 40 + 1, c // 40 + 2)]
    v = [c] * k + [1] * (len(a) - k)
    n = len(a)
elif kind == "long":
    # many faint frames beat every single bright one
    a, v = [rng.randint(8, 12) for _ in range(n)], [10] * n
    for i in rng.sample(range(n), max(1, n // 200)):
        a[i], v[i] = 60, 100
elif kind == "bowl":
    a = [rng.randint(1, 3) + abs(i - n // 2) * 100 // n for i in range(n)]
    v = [1 + i % c for i in range(n)]
else:
    a = [(1 if i % 2 == 0 else -1) * rng.randint(c - 2, c) for i in range(n)]
    v = arr(n, 1, 3)
a = a[:n]
print(n)
print(*a)
print(*v)
