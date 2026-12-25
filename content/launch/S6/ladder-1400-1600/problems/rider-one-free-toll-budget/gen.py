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
    if kind == "comb":
        # a spine of half the spots, each with one side road
        half = n // 2
        return list(range(1, half)) + [(i - half) % half + 1 for i in range(half + 1, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


# Args: seed n mode kind top. mode picks k; kind is the tree shape; top is the largest toll or
# a toll style: early (roads near the kitchen are huge), spike (a few huge tolls among small
# ones), distinct (growing tolls on a path, so every trip costs something different).
n, mode, kind, top = A[1], A[2], A[3], A[4]


def toll(i, p):
    if top == "early":
        return rng.randint(10 ** 8, 10 ** 9) if p <= 3 else rng.randint(0, 1000)
    if top == "spike":
        return 10 ** 9 if rng.random() < 0.002 else rng.randint(1, 1000)
    if top == "distinct":
        return i
    return rng.randint(0, top)


k = {"first": 2, "last": n, "mid": max(1, n // 2)}.get(mode) or rng.randint(1, n)
print(n, min(k, n))
for i, p in enumerate(parents(n, kind), 2):
    print(p, toll(i, p))
