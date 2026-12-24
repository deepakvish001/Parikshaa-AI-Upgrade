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


n, mode, kind, top = A[1], A[2], A[3], A[4]
limit = {"one": 1, "all": n - 1, "half": max(1, n // 2)}.get(mode) or rng.randint(1, n - 1)
print(n, limit)
for p in parents(n, kind):
    print(p, rng.randint(0, top))
