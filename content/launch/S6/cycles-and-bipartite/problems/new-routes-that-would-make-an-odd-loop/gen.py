# Args: seed n m kind. kind: random, bip, path, star, ring, tree,
# lateodd (bipartite network, one triangle in the last zone), zones (two large stars).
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


n, m, kind = A[1], A[2], A[3]
if kind == "bip":
    p = perm(n)
    half = max(1, n // 3)
    left, right = p[:half], p[half:]
    seen = set()
    if right:
        for _ in range(m):
            seen.add((rng.choice(left), rng.choice(right)))
    es = sorted(seen)
    rng.shuffle(es)
elif kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    es = [(n, i) for i in range(1, n)]
elif kind == "ring":
    es = [(i, i + 1) for i in range(1, n)] + [(n, 1)]
elif kind == "tree":
    es = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
elif kind == "lateodd":
    half = (n - 3) // 2
    seen = set((rng.randint(1, half), rng.randint(half + 1, n - 3)) for _ in range(m - 3))
    es = sorted(seen)
    rng.shuffle(es)
    es += [(n - 2, n - 1), (n - 1, n), (n, n - 2)]
elif kind == "zones":
    half = n // 2
    es = [(1, i) for i in range(2, half + 1)] + [(n, i) for i in range(half + 1, n)]
    rng.shuffle(es)
else:
    es = edges(n, m)
es = es[:70000]
print(n, len(es))
for u, v in es:
    print(u, v)
