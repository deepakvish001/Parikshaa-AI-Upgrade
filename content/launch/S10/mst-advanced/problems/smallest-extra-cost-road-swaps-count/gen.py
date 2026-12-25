import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, m, shape, mode, top = A[1], A[2], A[3], A[4], A[5]
name = list(range(1, n + 1))
rng.shuffle(name)
up = parents(n, shape)
half = max(1, top // 2)
roads = []
for i, p in enumerate(up):
    if mode == "level":
        w = half
    elif mode == "two":
        w = rng.choice([half, half + 1]) if top > 1 else 1
    elif mode in ("long", "apart"):
        w = rng.randint(1, half)
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
for _ in range(m - n + 1):
    if mode in ("long", "level", "two", "apart"):
        a = name[rng.randrange(max(1, n // 50))]
        b = name[n - 1 - rng.randrange(max(1, n // 50))]
        if a == b:
            a, b = name[0], name[-1]
    else:
        a, b = rng.sample(name, 2)
    if mode == "level":
        w = min(10**9, half + 1)
    elif mode == "two":
        w = half + 1 if top > 1 else 1
    elif mode == "apart":
        w = rng.randint(max(1, top - 1000), top)
    elif mode == "long":
        w = half if rng.random() < 0.5 else rng.randint(half, top)
    else:
        w = rng.randint(1, top)
    roads.append((a, b, w))
rng.shuffle(roads)
comp = list(range(n + 1))


def find(x):
    while comp[x] != x:
        comp[x] = comp[comp[x]]
        x = comp[x]
    return x


plan, rest = [], []
for r in sorted(roads, key=lambda r: r[2]):
    x, y = find(r[0]), find(r[1])
    if x != y:
        comp[x] = y
        plan.append(r)
    else:
        rest.append(r)
rng.shuffle(plan)
rng.shuffle(rest)
print(n, m)
for r in plan + rest:
    print(*r)
