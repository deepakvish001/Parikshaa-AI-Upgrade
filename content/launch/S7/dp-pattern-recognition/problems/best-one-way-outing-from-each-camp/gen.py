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


top, kind = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
print(n)
print(*[rng.randint(0, 20) for _ in range(n)])
if n > 1:
    label = perm(n)
    for i, u in enumerate(parents(n, kind)):
        print(label[u - 1], label[i + 1], rng.randint(1, 15))
