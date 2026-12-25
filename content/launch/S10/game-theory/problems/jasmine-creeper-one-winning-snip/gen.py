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


n, kind = A[1], A[2]
if kind in ("random", "path", "star", "binary", "deep"):
    up = parents(n, kind)
elif kind == "twins":
    half = (n - 1) // 2
    up = [1] * (n - 1)
    for v in range(2, half + 2):
        u = 1 if v == 2 else rng.randint(2, v - 1)
        up[v - 2] = u
        w = v + half
        up[w - 2] = 1 if u == 1 else u + half
    if (n - 1) % 2 == 1:
        up[n - 2] = rng.randint(1, n - 1)
elif kind == "broom":
    mid = n // 2
    up = [v - 1 if v <= mid else mid for v in range(2, n + 1)]
elif kind == "comb":
    up = []
    last = 1
    for v in range(2, n + 1):
        if v % 2 == 0:
            up.append(last)
            last = v
        else:
            up.append(rng.choice([last, 1]))
print(n)
if n > 1:
    print(*up)
