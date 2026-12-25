import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
rules = []


def pair(hi):
    u = rng.randint(1, hi - 1)
    return (u, rng.randint(u + 1, hi))


if kind in ("mix", "dense", "none"):
    d = arr(n, 1, 6)
    top = sum(d)
    c = arr(n, 1, max(1, top))
    w = arr(n, 1, 5)
    count = 0 if kind == "none" or n < 2 else (n // 2 if kind == "mix" else 2 * n)
    rules = [pair(n) for _ in range(min(count, 30000))]
elif kind == "hidden":
    d = arr(n, 1, 6)
    top = sum(d)
    c = [rng.randint(top // 2 + 1, top + 2) for _ in range(n)]
    w = arr(n, 1, 3)
    c[n - 1] = 1
    w[n - 1] = 9
    rules = [(rng.randint(1, n - 1), n)]
    rules += [pair(n) for _ in range(n // 3)]
elif kind == "easy":
    d = arr(n, 1, 9)
    c = [10**7] * n
    w = arr(n, 1, 1000)
    rules = [pair(n) for _ in range(n)] if n > 1 else []
elif kind == "huge":
    d = arr(n, 900, 1000)
    c = arr(n, 1, 100)
    w = arr(n, 900, 1000)
    rules = [pair(n) for _ in range(30000)]
elif kind == "path":
    d = arr(n, 1, 1000)
    top = sum(d)
    c = arr(n, 1, min(10**7, top))
    w = arr(n, 1, 1000)
    rules = [(i, i + 1) for i in range(1, n)]
elif kind == "under":
    d = arr(n, 500, 1000)
    c = [10**7] * n
    w = [1] * n
    c[n - 1] = 1
    w[n - 1] = 1000
    rules = [(i, i + 1) for i in range(1, n)]
else:
    d = arr(n, 1, 1000)
    top = sum(d)
    c = arr(n, 1, min(10**7, top))
    w = arr(n, 1, 1000)
    rules = [pair(n) for _ in range(30000)]
print(n, len(rules))
print(*d)
print(*c)
print(*w)
for u, v in rules:
    print(u, v)
