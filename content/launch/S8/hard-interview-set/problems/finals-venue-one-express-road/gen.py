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


n, kind, mode = A[1], A[2], A[3]
if mode == "big":
    teams = arr(n, 900, 1000)
elif mode == "sparse":
    teams = [rng.choice([0, 0, 0, rng.randint(1, 50)]) for _ in range(n)]
else:
    teams = arr(n, 0, 9)
print(n)
print(*teams)
if n > 1:
    label = perm(n)
    ps = parents(n, kind)
    for i, p in enumerate(ps):
        t = rng.randint(900, 1000) if mode == "big" else rng.randint(1, 20)
        print(label[p - 1], label[i + 1], t)
