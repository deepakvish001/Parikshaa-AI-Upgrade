import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
    off = [1][:k]
elif kind == "ends":
    es = [(i, i + 1) for i in range(1, n)]
    off = [1, n][:k]
elif kind == "tail":
    es = [(1, 2), (2, 3), (3, 1)] + [(i, i + 1) for i in range(3, n)]
    off = []
elif kind == "tree":
    es = [(p, i + 2) for i, p in enumerate(parents(n, "deep"))]
    es += edges(n, m)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))
    off = perm(n)[:k]
else:
    es = edges(n, m)
    off = perm(n)[:k]
es = es[:60000]
print(n, len(es), len(off))
if off:
    print(*off)
for u, v in es:
    print(u, v)
