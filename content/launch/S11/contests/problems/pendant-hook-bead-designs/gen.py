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
big = 1000
edge = []
colour = [1] * n
if kind in ("random", "path", "star", "binary", "deep"):
    edge = [(p, i + 2) for i, p in enumerate(parents(n, kind))]
    colours = rng.choice([1, 2, 3])
    colour = [rng.randint(1, colours) for _ in range(n)]
elif kind == "plain":
    edge = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
elif kind == "twins":
    half = max(1, n // 2)
    up = parents(half, "random")
    base = [rng.randint(1, 2) for _ in range(half)]
    edge = [(p, i + 2) for i, p in enumerate(up)]
    edge += [(p + half, i + 2 + half) for i, p in enumerate(up)]
    edge.append((1, half + 1))
    n = 2 * half
    colour = base + base
    if rng.randrange(3) == 0:
        colour[rng.randrange(n)] = 3
elif kind == "mirror":
    colour = [1 + min(i, n - 1 - i) % 3 for i in range(n)]
    edge = [(i, i + 1) for i in range(1, n)]
elif kind == "spider":
    legs = rng.randint(3, 6)
    for i in range(2, n + 1):
        edge.append((1 if i <= legs + 1 else i - legs, i))
elif kind == "broom":
    half = n // 2
    edge = [(i, i + 1) for i in range(1, half)]
    edge += [(half, i) for i in range(half + 1, n + 1)] if half else []
    colour = [rng.choice([big, big - 1]) for _ in range(n)]
else:
    edge = [(i, i + 1) for i in range(1, n)]
    colour = [rng.randint(1, big) for _ in range(n)]
name = perm(n)
out = [0] * n
for i in range(n):
    out[name[i] - 1] = colour[i]
print(n)
print(*out)
lines = [(name[u - 1], name[v - 1]) for u, v in edge]
rng.shuffle(lines)
for u, v in lines:
    if rng.randrange(2):
        u, v = v, u
    print(u, v)
