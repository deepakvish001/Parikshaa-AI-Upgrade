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
print(n)
if kind == "equal":
    w = [7] * n
    par = parents(n, "random") if n > 1 else []
elif kind == "big":
    w = [rng.randint(10**9 - 5, 10**9) for _ in range(n)]
    par = parents(n, "random") if n > 1 else []
elif kind == "bigpath":
    w = [10**9] * n
    par = parents(n, "path")
elif kind == "bigstar":
    w = [10**9] * n
    par = parents(n, "star")
elif kind == "heavy":
    w = [rng.choice([1, 2, 50, 60]) for _ in range(n)]
    par = parents(n, "random") if n > 1 else []
else:
    w = [rng.randint(1, 20) for _ in range(n)]
    par = parents(n, kind) if n > 1 else []
print(*w)
if n > 1:
    print(*par)
