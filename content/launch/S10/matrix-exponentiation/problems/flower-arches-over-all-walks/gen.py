import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, far, kind = A[1], A[2], A[3]
n = rng.randint(1, top)
L = rng.randint(1, far)
if kind in ("max", "dense", "ring", "parallel"):
    n = top
if kind in ("max", "ring", "parallel"):
    L = far - rng.randint(0, 3)
s, t = rng.randint(1, n), rng.randint(1, n)
def path(u, v):
    return (u, v, rng.randint(0, 1))
if kind == "dense" or kind == "max":
    paths = [path(rng.randint(1, n), rng.randint(1, n)) for _ in range(400)]
elif kind == "ring":
    paths = [path(i, i % n + 1) for i in range(1, n + 1)] + [path(1, 1), path(n, 1)]
elif kind == "parallel":
    base = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)] + [(i, i % n + 1) for i in range(1, n + 1)]
    paths = [path(*rng.choice(base)) for _ in range(400 - len(base))] + [path(*p) for p in base]
elif kind == "multi":
    base = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(3)]
    paths = [path(*rng.choice(base)) for _ in range(rng.randint(3, 3 * n))]
elif kind == "none":
    paths = []
else:
    paths = [path(rng.randint(1, n), rng.randint(1, n)) for _ in range(rng.randint(n, min(400, 3 * n)))]
if kind == "noarch":
    paths = [(u, v, 0) for u, v, r in paths]
if kind == "allarch":
    paths = [(u, v, 1) for u, v, r in paths]
paths = paths[:400]
print(n, len(paths), L, s, t)
for u, v, r in paths:
    print(u, v, r)
