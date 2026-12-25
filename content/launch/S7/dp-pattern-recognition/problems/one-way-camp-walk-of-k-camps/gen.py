# Args: seed, largest n, kind (random, binary, deep, path, star; anti: behind, negative, twolong, whole)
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


top, kind = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
k = rng.randint(1, n)
if A[0] >= 40:
    k = max(1, n // 2 + rng.randint(-50, 50))
if kind in ("behind", "negative", "twolong", "whole"):
    n = top
    if kind == "behind":
        # poor camps next to the base, rich camps hidden behind some of them
        half = n // 3
        par = [1] * half + [rng.randint(2, half + 1) for _ in range(n - 1 - half)]
        v = [0] * (half + 1) + [rng.choice([0, 0, 0, 10000]) for _ in range(n - 1 - half)]
        w = [rng.randint(1, 30) for _ in range(n - 1)]
        k = rng.randint(n // 8, n // 4)
    elif kind == "negative":
        par = parents(n, "deep")
        v = [rng.randint(0, 3) for _ in range(n)]
        w = [rng.randint(9000, 10000) for _ in range(n - 1)]
        k = n - rng.randint(0, 20)
    elif kind == "twolong":
        # two long chains from the base, only one of them can be left open
        par = [1, 1] + list(range(2, n - 1))
        v = [rng.randint(0, 40) for _ in range(n - 2)] + [10000, 10000]
        w = [rng.randint(1, 3) for _ in range(n - 1)]
        k = n
    else:
        par = parents(n)
        v = [rng.randint(0, 10000) for _ in range(n)]
        w = [rng.randint(1, 10000) for _ in range(n - 1)]
        k = n
    print(n, k)
    print(*v)
    for u, d in zip(par, w):
        print(u, d)
    sys.exit(0)
print(n, k)
print(*[rng.randint(0, 40) for _ in range(n)])
for i, u in enumerate(parents(n, kind) if n > 1 else []):
    print(u, rng.randint(1, 15))
