import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
if kind == "tiny":
    days, top = arr(n, 1, 6), 4
elif kind == "far":
    days, top = [big] * n, 3
elif kind == "huge":
    days, top = arr(n, big - 3, big), big
elif kind == "same":
    days, top = [4] * n, 2
else:
    days, top = arr(n, 1, 100), 40
print(n, q)
print(*days)
for k in range(q):
    renew = rng.random() < (0.35 if kind != "far" else 0.0)
    if renew and k:
        d = big if kind == "huge" else rng.randint(1, max(days))
        print(2, rng.randint(1, n), d)
        continue
    if kind in ("far", "whole"):
        l, r = 1, n
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    d = big if kind == "huge" and rng.random() < 0.6 else rng.randint(1, top)
    print(1, l, r, d)
