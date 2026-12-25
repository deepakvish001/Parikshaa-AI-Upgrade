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


n, r, shape, kind = A[1], A[2], A[3], A[4]
p = parents(n, shape) if n > 1 else []
if kind == "ends":
    g = [min(i, n + 1 - i) for i in range(1, n + 1)]
elif kind == "cross":
    g = [(i - 1) % ((n + 1) // 2) + 1 for i in range(1, n + 1)]
elif kind == "blocks":
    w = max(1, n // r)
    g = [min(r, (i - 1) // w + 1) for i in range(1, n + 1)]
elif kind == "single":
    g = perm(n)
elif kind == "mixed":
    g = [rng.randint(1, r) if rng.random() < 0.3 else rng.randint(1, n) for _ in range(n)]
elif kind == "pairs":
    g = [i // 2 + 1 for i in range(n)]
    rng.shuffle(g)
elif kind == "near":
    g = [max(1, min(n, i - rng.randint(0, r))) for i in range(1, n + 1)]
else:
    g = arr(n, 1, r)
print(n)
if n > 1:
    print(*p)
print(*g)
