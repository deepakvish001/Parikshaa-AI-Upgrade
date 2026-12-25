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


n, m, q, shape, mode, top = A[1], A[2], A[3], A[4], A[5], A[6]
name = list(range(1, n + 1))
rng.shuffle(name)
up = parents(n, shape) if n > 1 else []
roads = []
half = max(1, top // 2)
for i, p in enumerate(up[:m]):
    if mode == "rise":
        w = min(top, 1 + i * top // n)
    elif mode == "flat":
        w = top
    elif mode == "bypass":
        w = rng.randint(1, half)
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
while len(roads) < m and n > 1:
    if mode == "bypass":
        a, b = name[rng.randrange(n // 2 + 1)], name[rng.randrange(n // 2, n)]
        if a == b:
            a, b = name[0], name[-1]
        w = rng.randint(half, top)
    else:
        a, b = rng.sample(name, 2)
        w = top if mode in ("flat", "rise") else rng.randint(1, top)
    roads.append((a, b, w))
rng.shuffle(roads)
print(n, len(roads), q)
for r in roads:
    print(*r)
for i in range(q):
    if mode in ("rise", "bypass") and n > 3:
        a = name[rng.randrange(max(1, n // 20))]
        b = name[n - 1 - rng.randrange(max(1, n // 20))]
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.02:
        b = a
    if mode == "near" and roads:
        r = rng.choice(roads)
        s = rng.choice(roads)
        a, b = r[0], s[1]
    print(a, b)
