import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("full", "whole", "still") else rng.randint(1, top)
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    if kind == "whole":
        l, r = 1, n
    if kind == "single":
        r = l
    d = 0 if kind == "still" else rng.randint(-20, 20) or 5
    print(n, l, r, d)
    print(*arr(n, -50, 50))
