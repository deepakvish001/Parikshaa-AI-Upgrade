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


n, T, kind = A[1], A[2], A[3]
shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind.split("-")[0], "random")
up = parents(n, shape) if n > 1 else []
label = list(range(1, n + 1)) if shape == "star" and n > 60000 else perm(n)
style = kind.split("-")[-1]
rows = []
for i, p in enumerate(up):
    if style == "exact":
        w = T
    elif style == "wide":
        w = rng.randint(T, 1000)
    elif style == "narrow":
        w = rng.randint(1, max(1, T - 1))
    elif style == "ends":
        w = rng.choice((1, 1000))
    elif style == "turns":
        w = max(1, T - 3) if i % 2 else min(1000, T + 3)
    elif style == "near":
        w = rng.randint(max(1, T - 2), min(1000, T + 2))
    else:
        w = rng.randint(1, min(1000, 2 * T))
    a, b = label[i + 1], label[p - 1]
    rows.append((a, b, w) if rng.random() < 0.5 else (b, a, w))
rng.shuffle(rows)
print(n, T)
for row in rows:
    print(*row)
