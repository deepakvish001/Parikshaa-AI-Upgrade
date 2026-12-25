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


n, kind, shape = A[1], A[2], A[3]
V, D = A[4], A[5]
up = parents(n, shape) if n > 1 else []
if kind == "random":
    a = arr(n, 0, V)
elif kind == "equal":
    a = [rng.randint(0, V)] * n
elif kind == "rising":
    a = sorted(arr(n, 0, V))
elif kind == "falling":
    a = sorted(arr(n, 0, V), reverse=True)
elif kind == "zigzag":
    a = [V if i % 2 else 0 for i in range(n)]
elif kind == "deepfull":
    a = [0 if i < n // 2 else V for i in range(n)]
else:
    a = [rng.choice([0, V]) for _ in range(n)]
print(n)
print(*a)
for u in up:
    print(u, D if kind in ("deepfull", "equal") else rng.randint(0, D))
