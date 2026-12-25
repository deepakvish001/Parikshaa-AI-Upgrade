import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
es = []
have = set()


def add(u, v):
    k = (min(u, v), max(u, v))
    if u != v and k not in have:
        have.add(k)
        es.append((u, v))


if kind in ("random", "dense"):
    for v in range(2, n + 1):
        add(rng.randint(1, v - 1), v)
    extra = rng.randint(0, n) if kind == "random" else 2 * n
    for _ in range(extra):
        add(rng.randint(1, n), rng.randint(1, n))
elif kind == "tree":
    for v in range(2, n + 1):
        add(rng.randint(1, v - 1), v)
elif kind == "bipartite":
    for v in range(2, n + 1):
        add(rng.choice(range(1 + (v % 2), v, 2)), v)
    for _ in range(n // 2):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if (u + v) % 2 == 1:
            add(u, v)
elif kind == "ladder":
    half = n // 2
    for i in range(1, half + 1):
        add(2 * i - 1, 2 * i)
        if i < half:
            add(2 * i - 1, 2 * i + 1)
            add(2 * i, 2 * i + 2)
    if n % 2:
        add(n - 1, n)
    if n >= 4:
        add(n - 3 - n % 2, n - n % 2)
else:
    # loops and lanes hung on each other: loops, chain, petals, oddfirst, oddlast, evenchain
    top = 1
    piece = 0
    while top < n:
        if kind == "petals":
            root, size = 1, 3 if rng.random() < 0.2 else 4
        elif kind == "loops":
            root, size = rng.randint(1, top), rng.randint(2, 7)
        else:
            root = top
            size = rng.choice((2, 4, 4, 6)) if kind != "chain" else rng.randint(2, 5)
            if kind == "oddfirst" and piece == 0:
                size = 3
            if kind == "oddlast" and top + 6 >= n:
                size = 3
        size = max(2, min(size, n - top + 1))
        ring = [root] + list(range(top + 1, top + size))
        for i in range(size - 1):
            add(ring[i], ring[i + 1])
        if size > 2:
            add(ring[-1], ring[0])
        top += size - 1
        piece += 1
name = [1]
if n > 1:
    name += [x + 1 for x in perm(n - 1)]
if kind == "path":
    es, name = [(i, i + 1) for i in range(1, n)], list(range(1, n + 1))
if kind == "cycle":
    es = [(i, i + 1) for i in range(1, n)] + [(n, 1)]
es = es[:60000]
rng.shuffle(es)
print(n, len(es))
for u, v in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
