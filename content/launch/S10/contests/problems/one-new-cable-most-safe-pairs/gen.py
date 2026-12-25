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


n, kind = A[1], A[2]
cables = []


def build(sizes, up):
    heads = []
    at = 1
    for s in sizes:
        group = list(range(at, at + s))
        at += s
        heads.append(group)
        if s >= 2:
            for i in range(s):
                cables.append((group[i], group[(i + 1) % s]))
    for i, p in enumerate(up):
        cables.append((rng.choice(heads[p - 1]), rng.choice(heads[i + 1])))


def split(total, most):
    sizes = []
    while total:
        s = min(total, rng.randint(1, most))
        sizes.append(s)
        total -= s
    return sizes


if kind in ("random", "path", "star", "binary", "deep"):
    build([1] * n, parents(n, kind))
elif kind in ("clusters", "deepclusters", "bincluster", "pathclusters"):
    sizes = split(n, 6 if kind != "pathclusters" else 3)
    shape = {"clusters": "random", "deepclusters": "deep", "bincluster": "binary", "pathclusters": "path"}[kind]
    build(sizes, parents(len(sizes), shape))
elif kind == "double":
    up = parents(n, rng.choice(["random", "path", "deep"]))
    build([1] * n, up)
    for u, v in list(cables):
        if rng.random() < 0.5:
            cables.append((v, u))
elif kind == "ring":
    build([n], [])
elif kind == "caterpillar":
    spine = max(1, n // 2)
    up = list(range(1, spine)) + [rng.randint(1, spine) for _ in range(n - spine)]
    build([1] * n, up)
elif kind == "trap":
    heavy = max(3, n // 5) if n >= 8 else 1
    long = max(1, n // 3)
    rest = n - 2 * heavy - long - 1
    sizes = [1] + [1] * long + [heavy, heavy] + [1] * max(0, rest)
    if rest < 0:
        sizes = [1] * n
    k = len(sizes)
    up = []
    for i in range(2, k + 1):
        if i == 2:
            up.append(1)
        elif i <= long + 1:
            up.append(i - 1)
        elif i <= long + 3:
            up.append(1)
        else:
            up.append(rng.randint(1, long + 1))
    build(sizes, up)
elif kind == "heavyhalf":
    t = (n - 1) // 31
    build([n - 1 - 19 * t, 1, 10 * t, 3 * t, 3 * t, 3 * t], [1, 2, 2, 4, 5])
elif kind == "broom":
    handle = n // 2
    up = list(range(1, handle)) + [handle] * (n - handle)
    build([1] * n, up)
else:
    build([1] * n, parents(n, "random"))
    for _ in range(rng.randint(1, max(1, n // 2))):
        if n >= 2:
            u, v = rng.sample(range(1, n + 1), 2)
            cables.append((u, v))
name = list(range(1, n + 1)) if kind == "heavyhalf" else perm(n)
rng.shuffle(cables)
print(n, len(cables))
for u, v in cables:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
