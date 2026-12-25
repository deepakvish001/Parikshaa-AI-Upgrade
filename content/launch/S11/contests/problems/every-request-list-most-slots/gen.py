import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, c = A[1], A[2], A[3]
T = 10**9


def one(lim, length):
    l = rng.randint(1, lim)
    return l, min(lim, l + rng.randint(0, length))


if kind == "rand":
    q = [one(c, c) for _ in range(n)]
elif kind == "short":
    q = [one(c, 2) for _ in range(n)]
elif kind == "points":
    q = [(x, x) for x in arr(n, 1, c)]
elif kind == "same":
    q = [(3, 7)] * n
elif kind == "disjoint":
    q = [(3 * i + 1, 3 * i + 2) for i in range(n)]
    rng.shuffle(q)
elif kind == "chain":
    q = [(i + 1, i + 2) for i in range(n)]
    rng.shuffle(q)
elif kind == "nested":
    q = [(i + 1, 3 * n - i) for i in range(n)]
    rng.shuffle(q)
elif kind == "long":
    q = [(1, T)] + [(2 * i + 2, 2 * i + 3) for i in range(n - 1)]
elif kind == "ends":
    q = [(rng.randint(1, c), c + rng.randint(0, 2)) for _ in range(n)]
else:
    q = [one(T, c) for _ in range(n)]
print(len(q))
for l, r in q:
    print(l, r)
