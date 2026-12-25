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


n, k, top, kind = A[1], A[2], A[3], A[4]
if kind in ("random", "path", "star", "binary", "deep"):
    up = parents(n, kind)
elif kind == "broom":
    half = max(1, n // 2)
    up = list(range(1, half)) + [half] * (n - half)
elif kind == "spider":
    up = [1 if i <= 4 else i - 3 for i in range(2, n + 1)]
elif kind == "caterpillar":
    spine = max(1, n // 2)
    up = list(range(1, spine)) + [rng.randint(1, spine) for _ in range(n - spine)]
else:
    up = parents(n, "random")
if k == 0:
    k = n
k = min(k, n)
name = perm(n)
roads = []
for i, p in enumerate(up):
    if kind == "equal":
        w = top
    elif kind == "path":
        w = rng.randint(max(1, top - 3), top)
    else:
        w = rng.randint(1, top)
    a, b = name[i + 1], name[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    roads.append((a, b, w))
rng.shuffle(roads)
print(n, k)
for road in roads:
    print(*road)
