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


n, kind = A[1], A[2]
if kind == "star":
    links = [(1, i) for i in range(2, n + 1)]
elif kind == "path":
    links = [(i - 1, i) for i in range(2, n + 1)]
else:
    shape = kind if kind in ("binary", "deep") else "random"
    links = [(p, i + 2) for i, p in enumerate(parents(n, shape))]
a = [rng.randint(0, 100) for _ in range(n)]
if kind == "sure":
    a = [100] * n
elif kind == "dark":
    a = [0] * n
elif kind == "certain":
    a = [rng.choice([0, 100]) for _ in range(n)]
elif kind in ("star", "path"):
    a = [rng.randint(1, 99) for _ in range(n)]
names = perm(n)
links = [(names[u - 1], names[v - 1]) for u, v in links]
rng.shuffle(links)
shown = [0] * n
for i in range(n):
    shown[names[i] - 1] = a[i]
print(n)
print(*shown)
for u, v in links:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
