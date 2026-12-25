import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "random":
    a = sorted(arr(n, -A[3], A[3]))
    cut = rng.randrange(n)
elif kind == "distinct":
    a = sorted(rng.sample(range(-10**9, 10**9), n))
    cut = rng.randrange(n)
elif kind == "mostly":
    v = rng.randint(-10**9 + 5, 10**9)
    a = [v - rng.randint(1, 5)] + [v] * (n - 1)
    cut = rng.randrange(n)
elif kind == "equal":
    a = [rng.randint(-10**9, 10**9)] * n
    cut = 0
elif kind == "sorted":
    a = sorted(arr(n, -A[3], A[3]))
    cut = 0
elif kind == "lastfew":
    a = sorted(rng.sample(range(-10**9, 10**9), n))
    cut = rng.randint(1, min(3, n - 1))
elif kind == "two":
    k = rng.randint(1, n - 1)
    a = [-10**9] * k + [10**9] * (n - k)
    cut = rng.randrange(n)
a = a[cut:] + a[:cut]
print(n)
print(*a)
