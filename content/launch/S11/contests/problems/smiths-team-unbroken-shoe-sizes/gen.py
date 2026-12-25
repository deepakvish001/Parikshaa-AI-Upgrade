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


n, top, kind = A[1], A[2], A[3]
shape = "random"
if kind in ("path", "pathmix"):
    shape = "path"
elif kind == "star":
    shape = "star"
elif kind == "deep":
    shape = "deep"
elif kind in ("binary", "halves"):
    shape = "binary"
if kind == "block":
    size = perm(n)
elif kind == "path":
    size = perm(n)
elif kind == "pathmix":
    size = [2 * i for i in range(1, n // 2 + 1)] + [2 * i - 1 for i in range(1, n - n // 2 + 1)]
elif kind == "halves":
    size = [rng.choice([i, i + 1, top]) for i in range(1, n + 1)]
elif kind == "far":
    base = 10**9 - top
    size = [base + rng.randint(1, top) for _ in range(n)]
else:
    size = arr(n, 1, top)
print(n)
if n > 1:
    print(*parents(n, shape))
print(*size)
