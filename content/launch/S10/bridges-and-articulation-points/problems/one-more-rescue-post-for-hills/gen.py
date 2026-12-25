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


n, extra, k, kind = A[1], A[2], A[3], A[4]
edges = []
if kind in ("random", "path", "star", "binary", "deep"):
    for i, p in enumerate(parents(n, kind)):
        edges.append((p, i + 2))
    for _ in range(extra):
        u, v = rng.sample(range(1, n + 1), 2)
        edges.append((u, v))
elif kind == "double":
    for i, p in enumerate(parents(n, "deep")):
        edges.append((p, i + 2))
    for p, c in rng.sample(edges, min(extra, len(edges))):
        edges.append((c, p))
elif kind == "cycle":
    edges = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "beads":
    last, v = 1, 2
    while v <= n:
        size = rng.randint(1, max(1, extra))
        ring = [last] + list(range(v, min(n + 1, v + size)))
        v += size
        if len(ring) == 2:
            edges.append((ring[0], ring[1]))
        else:
            edges += [(ring[i], ring[(i + 1) % len(ring)]) for i in range(len(ring))]
        last = ring[rng.randrange(1, len(ring))] if rng.random() < 0.7 else ring[0]
elif kind == "trap":
    # a long thin arm against a short arm that ends in a big ring
    arm = n // 3
    for i in range(2, arm + 2):
        edges.append((i - 1, i))
    a = arm + 2
    edges.append((1, a))
    ring = list(range(a, n + 1))
    if len(ring) > 2:
        edges += [(ring[i], ring[(i + 1) % len(ring)]) for i in range(len(ring))]
    else:
        edges += [(ring[i], ring[i + 1]) for i in range(len(ring) - 1)]
elif kind == "twoends":
    edges = [(i, i + 1) for i in range(1, n)]
    for i in range(extra):
        v = rng.randrange(1, n)
        edges.append((v, v + 1))
if kind == "twoends":
    posts = [n // 3 + 1, max(n // 3 + 2, 2 * n // 3)]
    posts = sorted(set(min(p, n) for p in posts))
elif kind == "trap":
    posts = [1]
else:
    posts = rng.sample(range(1, n + 1), max(1, min(k, n)))
name = perm(n)
rng.shuffle(edges)
print(n, len(edges), len(posts))
print(*[name[p - 1] for p in posts])
for u, v in edges:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
