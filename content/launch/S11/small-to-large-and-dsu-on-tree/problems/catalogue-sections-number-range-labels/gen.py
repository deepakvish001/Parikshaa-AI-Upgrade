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


n, kind, shape = A[1], A[2], A[3]


def tree(n, shape):
    if shape == "broom":
        half = n // 2
        return [i - 1 for i in range(2, half + 1)] + [half] * (n - max(half, 1))
    if shape == "comb":
        out = []
        for i in range(2, n + 1):
            out.append(i - 2 if i % 2 == 1 else i - 1)
        return [max(1, x) for x in out]
    if shape == "twoarms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    return parents(n, shape)


def values(n, kind):
    if kind == "equal":
        return [7] * n
    if kind == "tiny":
        return [rng.randint(1, 4) for _ in range(n)]
    if kind == "dense":
        return [rng.randint(1, n + 2) for _ in range(n)]
    if kind == "perm":
        out = list(range(1, n + 1))
        rng.shuffle(out)
        return out
    if kind == "up":
        return list(range(1, n + 1))
    if kind == "down":
        return list(range(n, 0, -1))
    if kind == "gaps":
        out = [2 * i for i in range(1, n + 1)]
        rng.shuffle(out)
        return out
    if kind == "fill":
        half = n // 2
        out = [2 * i for i in range(1, half + 1)] + [2 * i + 1 for i in range(n - half)]
        return out
    if kind == "top":
        return [10**9 - rng.randint(0, n) for _ in range(n)]
    if kind == "wide":
        return [rng.randint(1, 10**9) for _ in range(n)]
    raise ValueError(kind)


print(n)
if n > 1:
    print(*tree(n, shape))
print(*values(n, kind))
