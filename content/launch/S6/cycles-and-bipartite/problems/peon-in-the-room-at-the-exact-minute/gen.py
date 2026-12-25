# Args: seed n m q kind top. kind: random, path, oddend, closed, tree, bip,
# split (rooms of another group are never reached), exact (far odd loop, bells at the first possible minute or 2 away).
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


n, m, q, kind = A[1], A[2], A[3], A[4]
top = A[5]
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "oddend":
    es = [(i, i + 1) for i in range(1, n)] + [(n - 2, n)]
elif kind == "closed":
    es = [(i, i + 1) for i in range(2, n)]
elif kind == "tree":
    es = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
elif kind == "bip":
    es = sorted({(rng.randrange(1, n + 1, 2), rng.randrange(2, n + 1, 2)) for _ in range(m)})
elif kind == "split":
    half = n // 2
    es = [(i, i + 1) for i in range(1, half)]
    es += [(i, i + 1) for i in range(half + 1, n)] + [(half + 1, half + 3)]
elif kind == "exact":
    es = [(i, i + 1) for i in range(1, n)] + [(n - 2, n)]
else:
    es = edges(n, m)
es = es[:30000]
print(n, len(es), q)
for u, v in es:
    print(u, v)
if kind == "exact":
    adj = [[] for _ in range(n + 1)]
    for u, v in es:
        adj[u].append(v)
        adj[v].append(u)
    best = {(1, 0): 0}
    order = [(1, 0)]
    for u, p in order:
        for v in adj[u]:
            if (v, 1 - p) not in best:
                best[(v, 1 - p)] = best[(u, p)] + 1
                order.append((v, 1 - p))
    for _ in range(q):
        r, p = rng.choice(order)
        print(r, max(0, best[(r, p)] + rng.choice([-2, 0, 2])))
    q = 0
for _ in range(q):
    r = rng.choice([1, rng.randint(1, n), rng.randint(1, n)])
    t = rng.choice([0, rng.randint(0, min(top, 2 * n)), rng.randint(0, top)])
    print(r, t)
