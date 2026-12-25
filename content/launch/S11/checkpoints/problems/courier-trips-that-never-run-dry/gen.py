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


n, top, kind = A[1], A[2], A[3]
label = perm(n)
if kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "spider":
    legs = max(1, int(n ** 0.5))
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
else:
    up = parents(n, kind if kind in ("binary", "deep") else "random")
flavor = A[4] if len(A) > 4 else "mixed"
K = rng.randint(0, top)
roads = []
for i in range(2, n + 1):
    if flavor == "gain":
        w = rng.randint(0, top)
    elif flavor == "loss":
        w = -rng.randint(0, top)
        K = 1000000000
    elif flavor == "alt":
        w = top if i % 2 else -top
        K = top
    elif flavor == "zero":
        w = 0
    elif flavor == "rich":
        w = rng.randint(1, top)
        K = top
    elif flavor == "poor":
        w = rng.randint(-top, top)
        K = 0
    else:
        w = rng.randint(-top, top)
    a, b = label[up[i - 2] - 1], label[i - 1]
    if rng.random() < 0.5:
        a, b = b, a
    roads.append((a, b, w))
rng.shuffle(roads)
print(n, K)
for r in roads:
    print(*r)
