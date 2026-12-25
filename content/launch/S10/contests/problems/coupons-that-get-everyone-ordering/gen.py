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


shape, kind, top = A[1], A[2], A[3]
n = A[4]
if shape in ("random", "path", "star", "binary", "deep"):
    up = list(parents(n, shape)) if n > 1 else []
    pairs = [(up[i], i + 2) for i in range(n - 1)]
elif shape == "broom":
    half = max(1, n // 2)
    pairs = [(i - 1, i) for i in range(2, half + 1)] + [(half, i) for i in range(half + 1, n + 1)]
elif shape == "hubs":
    h = max(1, int(n ** 0.5))
    pairs = [(i - 1, i) for i in range(2, h + 1)] + [(rng.randint(1, h), i) for i in range(h + 1, n + 1)]
else:
    spine = max(1, n // 3)
    pairs = [(i - 1, i) for i in range(2, spine + 1)] + [((i % spine) + 1, i) for i in range(spine + 1, n + 1)]
label = perm(n)
if kind == "bighub":
    label = list(range(1, n + 1))
pairs = [(label[a - 1], label[b - 1]) for a, b in pairs]
rng.shuffle(pairs)
pairs = [p if rng.random() < 0.5 else (p[1], p[0]) for p in pairs]
deg = [0] * (n + 1)
for a, b in pairs:
    deg[a] += 1
    deg[b] += 1
t = []
for v in range(1, n + 1):
    d = deg[v]
    if kind == "mix":
        t.append(rng.randint(0, min(n, d + 1)))
    elif kind == "full":
        t.append(min(n, d))
    elif kind == "over":
        t.append(min(n, d + 1))
    elif kind == "one":
        t.append(min(n, 1))
    elif kind == "two":
        t.append(min(n, 2) if d > 1 else 1)
    elif kind in ("half", "bighub"):
        t.append((d + 1) // 2)
    elif kind == "most":
        t.append(max(0, d - 1) if rng.random() < 0.8 else d)
    else:
        t.append(rng.randint(1, max(1, d)) if d else 0)
if top == "equal":
    c = [7] * n
elif top == "big":
    c = [rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
elif top == "two":
    c = [rng.choice([1, 10**9]) for _ in range(n)]
elif top == "leafcheap":
    c = [rng.randint(1, 10) if deg[v] <= 1 else rng.randint(100, 10**6) for v in range(1, n + 1)]
else:
    c = [rng.randint(1, int(top)) for _ in range(n)]
print(n)
print(*t)
print(*c)
for a, b in pairs:
    print(a, b)
