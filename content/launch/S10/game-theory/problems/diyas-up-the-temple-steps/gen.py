import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, d, top, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    up = parents(n, "random")
elif kind == "path":
    up = parents(n, "path")
elif kind == "star":
    up = parents(n, "star")
elif kind == "deep" or kind == "zero":
    up = parents(n, "deep")
else:
    up = parents(n, "binary")
a = arr(n, 0, top)
if kind == "zero":
    depth = [0] * (n + 1)
    last, total = 0, 0
    for v in range(2, n + 1):
        depth[v] = depth[up[v - 2]] + 1
        if depth[v] // d % 2 == 1:
            total ^= a[v - 1]
            last = v
    if last and (total ^ a[last - 1]) <= top:
        a[last - 1] ^= total
print(n, d)
if n > 1:
    print(*up)
print(*a)
