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
shape, mode = kind.split("_")
if shape == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif n > 1:
    up = parents(n, shape)
else:
    up = []
label = perm(n)
edges_ = []
for i, p in enumerate(up):
    w = 1 if mode in ("unit", "exact") else rng.randint(1, 10**4 if mode in ("big", "huge") else 4)
    u, v = label[p - 1], label[i + 1]
    edges_.append((u, v, w) if rng.random() < 0.5 else (v, u, w))
def reach():
    if mode == "unit":
        return rng.randint(0, 3)
    if mode == "exact":
        return rng.choice([1, 2, 3, n])
    if mode == "huge":
        return 10**9
    if mode == "big":
        return rng.randint(0, 3 * 10**5 if shape != "path" else 10**8)
    if mode == "two":
        return rng.choice([0, 10**9])
    return rng.randint(0, 20)
print(n)
print(*[reach() for _ in range(n)])
for e in edges_:
    print(*e)
