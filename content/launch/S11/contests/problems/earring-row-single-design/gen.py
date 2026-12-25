import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, max(2, n // 3))
elif kind == "few":
    a = arr(n, 1, 3)
elif kind == "equal":
    a = [10**9] * n
elif kind == "distinct":
    a = rng.sample(range(1, 10**9), n)
elif kind == "xor":
    base = [1, 2, 3, 4, 5, 6, 7]
    a = [rng.choice(base) for _ in range(n)]
elif kind == "pairs":
    half = arr((n + 1) // 2, 1, 10**9)
    a = (half + half[::-1])[:n]
elif kind == "cancel":
    a = []
    while len(a) < n:
        x = rng.randrange(1, 2**28)
        y = rng.randrange(1, 2**28)
        a += [x, y, x ^ y or 1]
    a = a[:n]
else:
    a = []
    while len(a) < n:
        x = rng.randrange(1, 10**9)
        a += [x, x]
    a = a[:n]
print(n, q)
print(*a)
for i in range(q):
    if kind in ("pairs", "twins") and i % 2 == 0:
        l = rng.randrange(1, max(2, n // 4 + 1))
        r = n + 1 - l
        if kind == "twins":
            l = 2 * rng.randrange(0, max(1, n // 4)) + 1
            r = min(n, l + 2 * rng.randrange(1, max(2, n // 4)) - 1 + rng.randrange(0, 2))
        l, r = min(l, r), max(l, r)
    elif kind == "distinct" or (kind == "cancel" and i % 2 == 0):
        l = 3 * rng.randrange(0, max(1, n // 6)) + 1
        r = min(n, l + 3 * rng.randrange(1, max(2, n // 6)) - 1)
        l = min(l, r)
    else:
        l = rng.randrange(1, n + 1)
        r = rng.randrange(1, n + 1)
        l, r = min(l, r), max(l, r)
    print(l, r)
