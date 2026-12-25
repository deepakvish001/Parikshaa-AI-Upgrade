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


n, kind, mode = A[1], A[2], A[3]
print(n)
if mode == "any":
    p = arr(n, 0, 100)
elif mode == "ends":
    p = [rng.choice([0, 100, 50]) for _ in range(n)]
elif mode == "high":
    p = arr(n, 90, 100)
elif mode == "sure":
    p = [100] * n
    p[0] = 50
else:
    p = [mode] * n
print(*p)
if n > 1:
    print(*parents(n, kind))
