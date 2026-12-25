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


n, m, k, kind = A[1], A[2], A[3], A[4]
cables = []


def tree(shape, size, base=1):
    return [(base + p - 1, base + i + 1) for i, p in enumerate(parents(size, shape))]


def extra(lo, hi):
    u, v = rng.sample(range(lo, hi + 1), 2)
    return (u, v)


calls = None
if kind in ("random", "tree", "path", "star", "binary", "deep"):
    shape = "random" if kind == "tree" else kind
    cables = tree(shape, n)
    while len(cables) < m:
        cables.append(extra(1, n))
elif kind == "double":
    cables = tree(rng.choice(["random", "path", "deep"]), n)
    base = list(cables)
    while len(cables) < m:
        u, v = rng.choice(base)
        cables.append((v, u) if rng.random() < 0.5 else (u, v))
elif kind == "ring":
    cables = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "clusters":
    size = max(3, int(n ** 0.5)) if n > 30 else 3
    heads = []
    s = 1
    while s <= n:
        e = min(n, s + size - 1)
        if e - s >= 2:
            cables += [(i, i + 1) for i in range(s, e)] + [(e, s)]
        else:
            cables += [(i, i + 1) for i in range(s, e)]
        if heads:
            cables.append((rng.randint(1, s - 1), rng.randint(s, e)))
        heads.append(s)
        s = e + 1
elif kind == "broom":
    half = n // 2
    cables = [(i, i + 1) for i in range(1, half)]
    cables += [(half, i) for i in range(half + 1, n + 1)]
    calls = [(rng.randint(1, max(1, half // 10)), rng.randint(half + 1, n)) for _ in range(k)]
elif kind == "tie":
    # a long path: every cable in the middle loses the same number of calls
    cables = [(i, i + 1) for i in range(1, n)]
    calls = [(1, n)] * k
elif kind == "local":
    cables = tree("path", n)
    calls = []
    for _ in range(k):
        x = rng.randint(1, n // 2)
        calls.append((x, x + rng.randint(0, 3) if x + 3 <= n else x))
names = list(range(1, n + 1))
rng.shuffle(names)
order = list(range(len(cables)))
rng.shuffle(order)
if calls is None:
    calls = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(k)]
print(n, len(cables), len(calls))
for i in order:
    u, v = cables[i]
    if rng.random() < 0.5:
        u, v = v, u
    print(names[u - 1], names[v - 1])
for a, b in calls:
    print(names[a - 1], names[b - 1])
