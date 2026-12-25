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


n, kind, k = A[1], A[2], A[3]
shape, width, spot = (kind.split("-") + ["mixed", "mixed"])[:3]
name = perm(n)
if spot in ("first", "ends"):
    name = list(range(1, n + 1))
if shape == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif shape == "caterpillar":
    half = (n + 1) // 2
    up = [i if i < half else rng.randint(1, half) for i in range(1, n)]
else:
    up = parents(n, shape) if n > 1 else []
trails = []
for i, p in enumerate(up):
    c = i + 2
    if width == "unit":
        t, w = 1, 1
    elif width == "max":
        t, w = 1000, 1000
    elif width == "split":
        t, w = rng.choice([1, 1000]), rng.choice([1, 1000])
    elif width == "pull":
        t, w = 1000, max(1, 1000 - i // 30)
    else:
        t, w = rng.randint(1, 1000), rng.randint(1, 1000)
    a, b = name[p - 1], name[c - 1]
    if rng.random() < 0.5:
        a, b = b, a
    trails.append((a, b, t, w))
rng.shuffle(trails)
k = min(k, n)
if spot == "first":
    huts = list(range(1, k + 1))
elif spot == "ends":
    huts = list(range(n - k + 1, n + 1))
else:
    huts = rng.sample(range(1, n + 1), k)
print(n, k)
print(*huts)
for row in trails:
    print(*row)
