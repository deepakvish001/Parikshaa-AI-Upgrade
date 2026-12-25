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


n, m, q, tree, kind = A[1], A[2], A[3], A[4], A[5]
print(n, m, q)
label = perm(n)
if tree == "broom":
    up = [i + 1 if i + 1 <= n // 2 else max(1, n // 2) for i in range(n - 1)]
elif tree == "double":
    up = [1 if i == 0 else (i if i % 2 else i) for i in range(n - 1)]
    up = [1 if i < 2 else i - 1 for i in range(n - 1)]
else:
    up = parents(n, tree) if n > 1 else []
for i, u in enumerate(up):
    a, b = label[u - 1], label[i + 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
if kind == "same":
    s = rng.randint(1, n)
    posts = [s] * m
elif kind == "outlier":
    home = [label[rng.randrange(max(1, n // 10))] for _ in range(3)]
    posts = [rng.choice(home) for _ in range(m)]
    for _ in range(max(1, m // 500) if m > 50 else 1):
        posts[rng.randrange(m)] = label[n - 1]
elif kind == "two":
    s, t = label[0], label[n - 1]
    posts = [rng.choice([s, t]) if rng.random() < 0.3 else s for _ in range(m)]
else:
    posts = arr(m, 1, n)
print(*posts)
for _ in range(q):
    if kind in ("wide", "outlier"):
        l = rng.randint(1, max(1, m // 10))
        r = rng.randint(max(l, m - m // 10), m)
    else:
        l = rng.randint(1, m)
        r = rng.randint(1, m)
        l, r = min(l, r), max(l, r)
    print(l, r)
