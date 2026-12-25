import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
M = 10**6
if kind in ("big", "climb", "tiny", "wide"):
    n, q = 50000, 20000
    V = M
else:
    n, q, V = A[2], A[3], A[4]
load = [M] * n if kind == "climb" else arr(n, -V, V)
print(n, q)
print(*load)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.choice([1, 1, 1, 2, 3, 3, 4])
    x = rng.randint(-V, V)
    if kind in ("big", "climb", "wide"):
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
    if kind == "climb":
        t = 3 if i % 100 == 99 else 1
        x = M
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "noreset":
        t = rng.choice([1, 1, 2, 3])
    if kind == "full":
        l, r = 1, n
    if i == q - 1:
        t = 3
    if t <= 2:
        print(t, l, r, x)
    else:
        print(t, l, r)
