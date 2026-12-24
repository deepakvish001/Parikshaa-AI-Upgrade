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
print(n, k)
print(*[rng.randint(0, 40) for _ in range(n)])
for i, u in enumerate(parents(n, kind) if n > 1 else []):
    print(u, rng.randint(1, 15))
