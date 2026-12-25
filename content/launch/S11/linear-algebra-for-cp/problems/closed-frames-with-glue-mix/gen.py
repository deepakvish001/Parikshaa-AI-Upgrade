import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, m, q, kind = A[1], A[2], A[3], A[4]
rods = []
bits = 3 if n <= 10 else 30
hi = (1 << bits) - 1
if kind == "random":
    rods = [(rng.randint(1, n), rng.randint(1, n), rng.randint(0, hi)) for _ in range(m)]
elif kind == "pieces":
    half = max(1, n // 2)
    for _ in range(m):
        lo, up = (1, half) if rng.random() < 0.5 else (min(n, half + 1), n)
        rods.append((rng.randint(lo, up), rng.randint(lo, up), rng.randint(0, hi)))
elif kind == "zero":
    rods = [(rng.randint(1, n), rng.randint(1, n), 0) for _ in range(m)]
elif kind == "potential":
    p = arr(n, 0, hi)
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        rods.append((u, v, p[u - 1] ^ p[v - 1]))
elif kind == "path":
    for i in range(1, min(n, m + 1)):
        rods.append((i, i + 1, rng.randint(0, hi)))
    while len(rods) < m:
        rods.append((n, 1, rng.randint(0, hi)))
    rng.shuffle(rods)
elif kind == "ordered":
    for i in range(1, min(n, m + 1)):
        rods.append((i + 1, i, rng.randint(0, hi)))
    while len(rods) < m:
        rods.append((1, n, rng.choice([1, 2, 4, 8])))
elif kind == "loops":
    for _ in range(m):
        u = rng.randint(1, n)
        rods.append((u, u, rng.choice([1, 2, 3])))
elif kind == "tree":
    for i, p in enumerate(parents(n)[:m]):
        rods.append((i + 2, p, rng.randint(0, hi)))
m = len(rods)
if n <= 10:
    asks = [rng.randint(0, hi) for _ in range(q)]
else:
    seen = [w for _, _, w in rods] or [0]
    asks = [rng.choice([0, 0, 1, rng.randint(0, hi), rng.choice(seen)]) for _ in range(q)]
print(n, m, q)
for r in rods:
    print(*r)
print(*asks)
