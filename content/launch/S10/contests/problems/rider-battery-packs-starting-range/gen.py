import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, kind = A[1], A[2]
m, q = A[3], A[4]
B = 10**9
roads = []
b = [rng.randint(0, 9) for _ in range(n)]
def tree(shape, lo, hi):
    ps = parents(n, shape)
    for i, p in enumerate(ps):
        roads.append([i + 2, p, rng.randint(lo, hi)])
def extra(lo, hi):
    while len(roads) < m:
        roads.append([rng.randint(1, n), rng.randint(1, n), rng.randint(lo, hi)])
if kind == "random":
    extra(1, 40)
elif kind == "connected":
    tree("random", 1, 50)
    extra(1, 60)
elif kind == "same":
    w = rng.randint(3, 30)
    tree("random", w, w)
    extra(w, w)
elif kind == "nopacks":
    b = [0] * n
    extra(1, 20)
elif kind == "zerosome":
    b = [rng.choice([0, 0, rng.randint(1, 15)]) for _ in range(n)]
    tree("deep", 1, 40)
    extra(1, 60)
elif kind in ("ladder", "star"):
    b = [rng.randint(0, 9) for _ in range(n)]
    have = b[0]
    for i in range(1, n):
        w = min(B, max(1, have + rng.randint(-3, 8)))
        roads.append([1 if kind == "star" else i, i + 1, w])
        have += b[i]
    extra(max(1, min(B, have)), B)
elif kind == "forest":
    half = max(1, n // 2)
    while len(roads) < m:
        side = rng.randrange(2)
        lo, hi = (1, half) if side == 0 or half == n else (half + 1, n)
        roads.append([rng.randint(lo, hi), rng.randint(lo, hi), rng.randint(1, 30)])
elif kind == "huge":
    b = [rng.randint(B - 1000, B) if rng.random() < 0.5 else 0 for _ in range(n)]
    tree("random", B // 2, B)
    extra(B - 1000, B)
elif kind == "bigsum":
    b = [B] * n
    b[0] = 0
    tree("path", B - 100, B)
    extra(B - 100, B)
elif kind == "climb":
    b = [1000] * n
    for i in range(1, n):
        roads.append([i, i + 1, 1000 * i + rng.randint(-500, 500)])
    extra(B // 2, B)
else:
    b = [1] * n
    for i in range(1, n):
        roads.append([i, i + 1, i + 40000])
    extra(B // 2, B)
roads = roads[:m]
while len(roads) < m:
    roads.append([rng.randint(1, n), rng.randint(1, n), rng.randint(1, 30)])
rng.shuffle(roads)
if rng.random() < 0.5:
    roads = [[v, u, w] for u, v, w in roads]
name = list(range(1, n + 1))
large = n > 1000
if large:
    rng.shuffle(name)
new = [0] * n
for i in range(n):
    new[name[i] - 1] = b[i]
print(n, m, q)
print(*new)
for u, v, w in roads:
    print(name[u - 1], name[v - 1], w)
for i in range(q):
    s, t = rng.randint(1, n), rng.randint(1, n)
    if large and kind in ("ladder", "climb", "chain", "bigsum"):
        r = rng.random()
        if r < 0.4:
            s, t = rng.randint(1, 50), rng.randint(n - 50, n)
        elif r < 0.6:
            t, s = rng.randint(1, 50), rng.randint(n - 50, n)
    print(name[s - 1], name[t - 1])
