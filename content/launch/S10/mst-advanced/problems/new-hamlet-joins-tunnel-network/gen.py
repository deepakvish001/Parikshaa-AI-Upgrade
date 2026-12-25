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


n, q, limit, shape, mode, top = A[1], A[2], A[3], A[4], A[5], A[6]
name = list(range(1, n + 1))
rng.shuffle(name)
up = parents(n, shape) if n > 1 else []
half = max(1, top // 2)
roads = []
for i, p in enumerate(up):
    if mode == "rise":
        w = min(top, 1 + i * top // n)
    elif mode == "flat":
        w = top
    elif mode == "cheap":
        w = rng.randint(half, top)
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
rng.shuffle(roads)
if mode == "one":
    sizes = [1] * q
elif mode == "big":
    sizes = [1] * q
    sizes[0] = limit - (q - 1)
else:
    sizes = [limit // q] * q
    for i in range(limit % q):
        sizes[i] += 1
    for _ in range(q):
        i, j = rng.randrange(q), rng.randrange(q)
        move = rng.randrange(sizes[i])
        sizes[i] -= move
        sizes[j] += move
print(n, q)
for r in roads:
    print(*r)
for k in sizes:
    pairs = []
    for _ in range(k):
        x = name[rng.randrange(max(1, n // 2), n)] if mode == "cheap" and n > 2 else rng.randint(1, n)
        if mode in ("cheap", "rise"):
            c = rng.randint(1, max(1, top // 4))
        elif mode == "flat":
            c = rng.choice([top, max(1, top - 1), top])
        elif mode == "dear":
            c = rng.randint(top, min(10**9, top * 2))
        elif mode == "same":
            x = name[0]
            c = rng.randint(1, top)
        else:
            c = rng.randint(1, top)
        pairs += [x, c]
    print(k, *pairs)
