import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
small = n <= 60
W = 5 if small else 10**9
paths = []
if p == 0:
    p = rng.randint(1, n)
if kind == "hub":
    # 1 - hub, many loops of two paths at the hub, the temple and village n behind long paths
    hub, p = 2, 3
    paths = [(1, hub, 1), (hub, p, W), (hub, n, W)]
    leaf = 4
    while len(paths) + 2 <= m and leaf < n:
        paths.append((hub, leaf, rng.randint(1, 3)))
        paths.append((hub, leaf, rng.randint(1, 3)))
        leaf += 1
elif kind == "stick":
    # a long line with a small loop at the far end to turn the mule
    top = n - 2
    for i in range(1, top):
        paths.append((i, i + 1, rng.randint(W - 100 if not small else 1, W)))
    paths += [(top, n - 1, W), (n - 1, n, W), (n, top, W)]
    p = top
elif kind == "twin":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    for i in range(n - 1):
        paths.append((order[i], order[i + 1], rng.randint(1, W)))
        if rng.random() < 0.5:
            paths.append((order[i], order[i + 1], rng.randint(1, W)))
    paths = paths[:m]
else:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    for i in range(m):
        if i < n - 1 and kind in ("random", "tree"):
            u, v = order[rng.randrange(i + 1)] if kind == "tree" else order[i], order[i + 1]
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        paths.append((u, v, rng.randint(1, W)))
if kind != "stick":
    rng.shuffle(paths)
print(n, len(paths), p)
for e in paths:
    print(*e)
