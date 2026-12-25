import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "wide", "tiny", "neg"):
    n, q = 50000, 20000
else:
    n, q = A[2], A[3]
res = [100] * n if kind in ("big", "neg", "equal") else arr(n, 1, 100)
if kind == "big":
    cur = [1000] * n
elif kind == "neg":
    cur = [-1000] * n
elif kind == "zeros":
    cur = [0] * n
else:
    cur = arr(n, -1000, 1000) if kind != "small" else arr(n, -2, 2)
print(n, q)
print(*res)
print(*cur)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.randint(1, 2)
    x = rng.randint(-10, 10)
    if kind in ("big", "neg", "wide"):
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
        x = -10 if kind == "neg" else 10 if kind == "big" else x
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "full":
        l, r = 1, n
    if i == q - 1:
        t = 2
    if t == 1:
        print(1, l, r, x)
    else:
        print(2, l, r)
