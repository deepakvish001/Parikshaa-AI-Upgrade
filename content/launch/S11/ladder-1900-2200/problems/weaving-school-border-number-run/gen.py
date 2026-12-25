import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, kind, shape = A[1], A[2], A[3]
print(n)
if kind == "perm":
    d = perm(n)
elif kind == "same":
    d = [rng.randint(1, n)] * n
elif kind == "up":
    d = list(range(1, n + 1))
elif kind == "down":
    d = list(range(n, 0, -1))
elif kind == "few":
    d = [rng.randint(1, min(n, 3)) for _ in range(n)]
elif kind == "dense":
    d = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
elif kind == "gaps":
    d = [rng.randrange(1, n + 1, 2) for _ in range(n)]
else:
    d = [rng.randint(1, n) for _ in range(n)]
print(*d)
if n > 1:
    print(*parents(n, shape))
