import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
belts = []

def weight():
    if kind in ("tiny", "tree", "dense"):
        return rng.randint(1, 6)
    return rng.randint(1, 10**9)

if kind in ("tree", "bigtree", "star"):
    order = perm(n)
    for i in range(1, n):
        p = order[0] if kind == "star" else order[rng.randrange(i)]
        a, b = order[i], p
        if rng.random() < 0.3:
            a, b = b, a
        belts.append((a, b, weight()))
    while len(belts) < m:
        belts.append((rng.randint(1, n), rng.randint(1, n), weight()))
elif kind == "chain":
    order = perm(n)
    for i in range(n - 1):
        a, b = order[i], order[i + 1]
        if i % 2 == 0:
            a, b = b, a
        belts.append((a, b, 10**9 - i))
    while len(belts) < m:
        belts.append((order[0], order[0], weight()))
elif kind == "ring":
    order = perm(n)
    for i in range(n):
        belts.append((order[i], order[(i + 1) % n], weight()))
    while len(belts) < m:
        belts.append((rng.randint(1, n), rng.randint(1, n), weight()))
    belts = belts[:m]
elif kind == "split":
    half = max(1, n // 2)
    for _ in range(m):
        side = rng.random() < 0.5 and half < n
        lo, hi = (half + 1, n) if side else (1, half)
        belts.append((rng.randint(lo, hi), rng.randint(lo, hi), weight()))
else:
    for _ in range(m):
        belts.append((rng.randint(1, n), rng.randint(1, n), weight()))
rng.shuffle(belts)
print(n, len(belts))
for u, v, w in belts:
    print(u, v, w)
