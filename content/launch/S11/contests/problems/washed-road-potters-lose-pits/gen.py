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


kind, size = A[1], A[2]
n = max(2, size if kind in ("chain", "star", "deep", "ring", "tails", "two") else rng.randint(2, size))
es = []
if kind == "chain":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "tails":
    k = max(2, n // 2)
    es = [(i, i % k + 1) for i in range(1, k + 1)] + [(rng.randint(1, i - 1), i) for i in range(k + 1, n + 1)]
elif kind == "two":
    n = max(4, n)
    k = n // 2
    es = [(i, i % k + 1) for i in range(1, k + 1)] + [(i, i + 1) for i in range(k + 1, n)] + [(n, k + 1), (1, k + 1)]
else:
    ps = parents(n, "deep" if kind == "deep" else "random")
    es = [(p, i) for i, p in enumerate(ps, 2)]
    if kind == "dense":
        for _ in range(rng.randint(1, max(1, n // 3))):
            u, v = rng.sample(range(1, n + 1), 2)
            es.append((u, v))
    if kind == "double":
        es += [e for e in es if rng.random() < 0.6]
es = es[:60000]
name = perm(n)
es = [(name[u - 1], name[v - 1]) if rng.random() < 0.5 else (name[v - 1], name[u - 1]) for u, v in es]
rng.shuffle(es)
top = 100 if len(es) % 2 else 2
a = [rng.randint(0, top) for _ in range(n)]
b = [rng.randint(0, top) for _ in range(n)]
if kind == "star" or (kind == "chain" and size % 2):
    a, b = [top] * n, [top] * n
print(n, len(es))
print(*a)
print(*b)
for u, v in es:
    print(u, v)
