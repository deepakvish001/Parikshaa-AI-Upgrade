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
shape = "random"
if kind in ("path", "pathslow"):
    shape = "path"
elif kind == "star":
    shape = "star"
elif kind in ("binary", "zip"):
    shape = "binary"
elif kind == "deep":
    shape = "deep"
par = parents(n, shape) if n > 1 else []
if kind == "perm" or kind in ("path", "star", "deep"):
    c = list(range(1, n + 1))
    rng.shuffle(c)
elif kind == "pathslow":
    c = [10**9 - 2 * i for i in range(n)]
    for i in range(0, n, 3):
        c[i] = 10**9 - 2 * rng.randrange(n) - 1
elif kind == "dups":
    c = [rng.randint(1, max(2, n // 3)) for _ in range(n)]
elif kind == "same":
    c = [rng.choice([5, 5, 5, 6])] * n
elif kind == "far":
    c = [rng.choice([1, 2, 10**9 - 1, 10**9]) for _ in range(n)]
elif kind == "zip":
    c = list(range(1, n + 1))
    rng.shuffle(c)
    c = [2 * x if i < n // 2 else x for i, x in enumerate(c)]
else:
    c = [rng.randint(1, n + 3) for _ in range(n)]
print(*c)
if n > 1:
    print(*par)
