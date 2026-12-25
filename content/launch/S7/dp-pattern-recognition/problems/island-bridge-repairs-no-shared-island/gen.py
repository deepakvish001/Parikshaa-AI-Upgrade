# Args: seed, n, shape, top saving. Shapes for anti tests: random, deep, star, path, binary, chain, full, peaks, twohubs, caterpillar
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


n, kind, hi = A[1], A[2], A[3]
if kind in ("chain", "full", "peaks"):
    # island 1 is one end of a long line, so a plain recursion goes n calls deep
    print(n)
    for i in range(1, n):
        if kind == "full":
            s = hi
        elif kind == "peaks":
            s = hi - 1 if i % 3 != 2 else hi
        else:
            s = rng.randint(1, hi)
        print(i, i + 1, s)
    sys.exit()
if kind in ("twohubs", "caterpillar"):
    print(n)
    if kind == "twohubs":
        edges = [(1, 2, hi)] + [(1 + i % 2, i, rng.randint(1, hi * 2 // 3)) for i in range(3, n + 1)]
    else:
        half = n // 2
        edges = [(i, i + 1, rng.randint(hi // 2, hi)) for i in range(1, half)]
        edges += [(i - half, i, rng.randint(hi // 3, hi * 3 // 4)) for i in range(half + 1, n + 1)]
    label = perm(n)
    rng.shuffle(edges)
    for u, v, s in edges:
        print(label[u - 1], label[v - 1], s)
    sys.exit()
print(n)
if n > 1:
    label = perm(n)
    edges = [(label[p - 1], label[i - 1]) for i, p in enumerate(parents(n, kind), 2)]
    rng.shuffle(edges)
    for u, v in edges:
        print(u, v, rng.randint(1, hi))
