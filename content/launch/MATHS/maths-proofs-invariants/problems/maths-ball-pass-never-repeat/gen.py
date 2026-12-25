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
if kind == "chain":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif kind == "double":
    up = [1] + [1 + i % 2 for i in range(3, n + 1)] if n > 1 else []
elif kind == "forks":
    up = []
    for i in range(2, n + 1):
        if i % 3 == 2:
            up.append(max(1, i - 3))
        else:
            up.append(i - 1 if i % 3 == 0 else i - 2)
elif kind == "comb":
    up = [i - 1 if i % 2 == 0 else max(1, i - 2) for i in range(2, n + 1)]
elif kind == "deep":
    up = parents(n, "deep") if n > 1 else []
else:
    up = parents(n, "random") if n > 1 else []
label = perm(n)
if kind == "chain" and A[0] % 2 == 0:
    label = list(range(1, n + 1))
pairs = []
for i, p in enumerate(up):
    u, v = label[i + 1], label[p - 1]
    if rng.random() < 0.5:
        u, v = v, u
    pairs.append((u, v))
rng.shuffle(pairs)
print(n)
for u, v in pairs:
    print(u, v)
