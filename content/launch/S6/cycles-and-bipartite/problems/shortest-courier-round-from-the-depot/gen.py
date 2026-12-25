# Args: seed n m kind. kind: random, tree, bigring, far, star, starring,
# away (rings only far from the depot, answer -1), race (an even round listed before an odd round one road shorter).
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


n, m, kind = A[1], A[2], A[3]
if kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
elif kind == "starring":
    es = [(1, i) for i in range(2, n + 1)] + [(n - 1, n)]
elif kind == "bigring":
    es = [(i, i + 1) for i in range(1, n)] + [(n, 1)]
elif kind == "far":
    es = [(i, i + 1) for i in range(1, n)] + [(n, n - 2)]
elif kind == "tree":
    es = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
    es += edges(n, m)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))
elif kind == "away":
    k = n // 2
    es = [(i, i + 1) for i in range(1, k)]
    for i in range(k, n - 1, 2):
        es += [(i, i + 1), (i + 1, i + 2), (i + 2, i)]
    rng.shuffle(es)
elif kind == "race":
    d = (n - 2) // 4
    es = []
    ends = []
    at = 2
    for _ in range(4):
        path = [1] + list(range(at, at + d))
        at += d
        es += [(path[i], path[i + 1]) for i in range(d)]
        ends.append(path[-1])
    es += [(ends[0], at), (ends[1], at), (ends[2], ends[3])]
else:
    es = edges(n, m)
es = es[:60000]
print(n, len(es))
for u, v in es:
    print(u, v)
