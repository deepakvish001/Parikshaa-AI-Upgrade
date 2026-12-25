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


n, m, kind = A[1], A[2], A[3]
edges = []
def ring(vs):
    for i in range(len(vs)):
        edges.append((vs[i], vs[(i + 1) % len(vs)]))
if kind == "random":
    for _ in range(m):
        edges.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "connected":
    for i, p in enumerate(parents(n, rng.choice(["random", "deep", "binary"]))):
        edges.append((p, i + 2))
    while len(edges) < m:
        edges.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "ring":
    ring(list(range(1, n + 1)))
elif kind == "path":
    edges = [(i, i + 1) for i in range(1, n)]
elif kind == "double":
    for i, p in enumerate(parents(n, "path")):
        for _ in range(rng.randint(1, 3)):
            if len(edges) < m:
                edges.append((p, i + 2))
elif kind == "theta":
    # many paths between villages 1 and 2
    v, step = 3, max(1, A[4])
    while v <= n and len(edges) + step + 1 <= m:
        inner = list(range(v, min(n + 1, v + rng.randint(1, step))))
        v += len(inner)
        walk = [1] + inner + [2]
        edges += [(walk[i], walk[i + 1]) for i in range(len(walk) - 1)]
    edges.append((1, 2))
elif kind == "cactus":
    v = 2
    while v <= n:
        size = rng.randint(1, max(1, A[4]))
        part = [rng.randint(max(1, v - 3), v - 1)] + list(range(v, min(n + 1, v + size)))
        v += size
        if len(part) == 2:
            edges.append((part[0], part[1]))
        else:
            ring(part)
elif kind == "ladder":
    half = n // 2
    for i in range(1, half):
        edges.append((i, i + 1))
        edges.append((half + i, half + i + 1))
    for i in range(1, half + 1):
        if i == 1 or i == half or rng.randrange(A[4]) == 0:
            edges.append((i, half + i))
elif kind == "chords":
    # one long ring with a few chords: long runs of partners
    ring(list(range(1, n + 1)))
    for _ in range(A[4]):
        edges.append(tuple(rng.sample(range(1, n + 1), 2)))
edges = edges[:m]
if not edges:
    edges = [(1, 2)]
name = perm(n)
rng.shuffle(edges)
print(n, len(edges))
for u, v in edges:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
