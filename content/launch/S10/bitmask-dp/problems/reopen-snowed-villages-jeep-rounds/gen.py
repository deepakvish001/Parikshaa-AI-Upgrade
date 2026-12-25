import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind, wk = A[1], A[2], A[3]
pairs = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
label = perm(n)
if kind == "path":
    roads = [(i, i + 1) for i in range(1, n)]
elif kind == "cycle":
    roads = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    roads = [(1, i) for i in range(2, n + 1)]
elif kind == "tree":
    roads = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
elif kind == "deep":
    roads = [(p, i + 2) for i, p in enumerate(parents(n, "deep"))]
elif kind == "dense":
    roads = [e for e in pairs if rng.random() < 0.7]
elif kind == "full":
    roads = pairs
elif kind == "none":
    roads = []
elif kind == "two":
    half = n // 2
    roads = [(i, j) for i, j in pairs if (i <= half) == (j <= half)]
    if n > 1:
        roads.append((half, half + 1))
elif kind == "broom":
    half = n // 2 + 1
    roads = [(i, i + 1) for i in range(1, half)] + [(half, i) for i in range(half + 1, n + 1)]
else:
    roads = rng.sample(pairs, min(len(pairs), rng.randint(n // 2, n + 2)))
roads = [(label[u - 1], label[v - 1]) for u, v in roads]
rng.shuffle(roads)
if wk == "small":
    weight = arr(n, 1, 9)
elif wk == "equal":
    weight = [rng.randint(1, 9)] * n
elif wk == "max":
    weight = [10**9] * n
elif wk == "skew":
    weight = [rng.choice([1, 2, 3, 10**9, 999999999]) for _ in range(n)]
else:
    weight = arr(n, 1, 10**9)
print(n, len(roads))
print(*weight)
for u, v in roads:
    print(u, v)
