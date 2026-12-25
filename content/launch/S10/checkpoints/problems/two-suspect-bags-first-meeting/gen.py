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


kind, n = A[1], A[2]
q = rng.randint(1, 8) if n < 100 else 15000
if kind == "star":
    up = [1] * (n - 1)
elif kind in ("path", "pathswap"):
    up = list(range(1, n))
elif kind == "broom":
    up = [i - 1 if i <= n // 2 + 1 else n // 2 + 1 for i in range(2, n + 1)]
elif kind == "teeth":
    spine = n // 2 + 1
    up = [i - 1 if i <= spine else i - spine for i in range(2, n + 1)]
elif kind in ("binary", "deep"):
    up = list(parents(n, kind))
else:
    up = list(parents(n, "random"))
parent = [0, 0] + up
depth = [0] * (n + 1)
for v in range(2, n + 1):
    depth[v] = depth[parent[v]] + 1
rows = [parent[:]]
rows[0][1] = 1
rows[0][0] = 1
for j in range(15):
    rows.append([rows[-1][w] for w in rows[-1]])
def lca(x, y):
    if depth[x] < depth[y]:
        x, y = y, x
    k = depth[x] - depth[y]
    for j in range(16):
        if k >> j & 1:
            x = rows[j][x]
    if x == y:
        return x
    for row in reversed(rows):
        if row[x] != row[y]:
            x, y = row[x], row[y]
    return rows[0][x]
def dist(x, y):
    return depth[x] + depth[y] - 2 * depth[lca(x, y)]
name = list(range(1, n + 1))
rng.shuffle(name)
name = [0] + name
print(n, q)
belts = [(name[i], name[parent[i]]) if rng.random() < 0.5 else (name[parent[i]], name[i]) for i in range(2, n + 1)]
rng.shuffle(belts)
for x, y in belts:
    print(x, y)
for _ in range(q):
    a, b, c, d = (rng.randint(1, n) for _ in range(4))
    if kind in ("pathswap", "broom") and n > 100:
        low, high = rng.randint(1, n // 10), rng.randint(n // 2 - n // 10, n // 2)
        a, b, c, d = low, high, rng.randint(high - n // 20, high), rng.randint(1, low + n // 20)
    if rng.random() < 0.1:
        c, d = b, a
    t = rng.randint(40000, 40000 + min(n, 5))
    ab = lca(a, b)
    p = max(ab, lca(a, c), lca(b, c), key=depth.__getitem__)
    r = max(ab, lca(a, d), lca(b, d), key=depth.__getitem__)
    if dist(a, p) > dist(a, r):
        p, r = r, p
    length = dist(p, r)
    first = t + dist(a, p)
    pick = rng.random()
    if dist(c, p) <= dist(c, r):
        off = 0 if pick < 0.7 else rng.choice([-1, 1, 2])
    elif pick < 0.6:
        off = rng.randint(0, 2 * length)
    elif pick < 0.85:
        off = rng.choice([0, 2 * length, 2 * length + 1, -1, 2 * length + 2])
    else:
        off = rng.randint(-2 * length - 3, 4 * length + 3)
    u = first + off - dist(c, p)
    if kind == "blind":
        u = t + rng.randint(-3, 3)
    u = min(100000, max(0, u))
    print(name[a], name[b], t, name[c], name[d], u)
