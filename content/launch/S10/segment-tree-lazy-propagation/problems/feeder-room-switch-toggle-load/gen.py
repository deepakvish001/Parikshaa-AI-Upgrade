import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "wide", "tiny"):
    n, q, V = 50000, 20000, 100000
else:
    n, q, V = A[2], A[3], A[4]
load = [V] * n if kind in ("big", "wide", "equal") else arr(n, 1, V)
on = [1] * n if kind in ("big", "allon") else [0] * n if kind == "alloff" else arr(n, 0, 1)
print(n, q)
print(*load)
print(*on)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.randint(1, 2)
    if kind in ("big", "wide"):
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "full" :
        l, r = 1, n
    if i == q - 1:
        t = 2
    print(t, l, r)
