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


n, m, q, bits, kind = A[1], A[2], A[3], A[4], A[5]
top = (1 << bits) - 1
pipes = []


def dye():
    return rng.randint(0, top)


if kind == "random":
    for _ in range(m):
        if n > 1:
            u, v = rng.sample(range(1, n + 1), 2)
            pipes.append((u, v, dye()))
elif kind == "tree":
    for i, p in enumerate(parents(n, "random")):
        pipes.append((p, i + 2, dye()))
elif kind == "path":
    for i in range(1, n):
        pipes.append((i, i + 1, dye()))
elif kind == "evencycle":
    k = n - n % 2
    for i in range(1, k + 1):
        pipes.append((i, i % k + 1, dye()))
elif kind == "oddcycle":
    k = n - 1 + n % 2
    for i in range(1, k + 1):
        pipes.append((i, i % k + 1, dye()))
elif kind == "bipartite":
    half = max(1, n // 2)
    for _ in range(m):
        if half < n:
            pipes.append((rng.randint(1, half), rng.randint(half + 1, n), dye()))
elif kind == "lateodd":
    for i in range(1, n):
        pipes.append((i, i + 1, 1 << rng.randrange(bits)))
    pipes.append((n - 2, n, top))
elif kind == "islands":
    half = n // 2
    for _ in range(m):
        lo, hi = (1, half) if rng.random() < 0.5 else (half + 1, n)
        if hi > lo:
            u, v = rng.sample(range(lo, hi + 1), 2)
            pipes.append((u, v, dye() if lo > 1 else rng.randint(0, 1)))
elif kind == "powers":
    for i in range(2, n + 1):
        pipes.append((1, i, 0))
    for k in range(min(m - n + 1, 3 * bits)):
        u, v = rng.sample(range(2, n + 1), 2)
        pipes.append((u, v, (1 << (k % bits)) | (rng.randint(0, 1) << rng.randrange(bits))))
rng.shuffle(pipes)
print(n, len(pipes), q)
for t in pipes:
    print(*t)
for i in range(q):
    a = rng.randint(1, n)
    b = a if rng.random() < 0.15 else rng.randint(1, n)
    print(a, b, rng.randint(0, 1))
