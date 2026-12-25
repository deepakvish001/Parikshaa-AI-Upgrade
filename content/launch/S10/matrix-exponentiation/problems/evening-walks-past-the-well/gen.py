import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, far, kind = A[1], A[2], A[3]
n = rng.randint(1, top)
L = rng.randint(1, far)
if kind in ("max", "dense", "ring", "wellend", "wellstart"):
    n = top
if kind in ("max", "ring", "wellend", "wellstart"):
    L = far - rng.randint(0, 3)
s, t, w = [rng.randint(1, n) for _ in range(3)]
if kind == "dense" or kind == "max":
    m = 400
    paths = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "ring":
    paths = [(i, i % n + 1) for i in range(1, n + 1)] + [(1, 1), (n, 1)]
elif kind == "multi":
    base = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(3)]
    paths = [rng.choice(base) for _ in range(rng.randint(3, 3 * n))]
elif kind == "none":
    paths = []
else:
    paths = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(rng.randint(n, min(400, 3 * n)))]
if kind == "wellend":
    t = w
    paths += [(i, w) for i in range(1, n + 1)]
if kind == "wellstart":
    s = w
    paths += [(w, i) for i in range(1, n + 1)]
if kind == "allwell":
    s = t = w
paths = paths[-400:]
print(n, len(paths), L, s, t, w)
for u, v in paths:
    print(u, v)
