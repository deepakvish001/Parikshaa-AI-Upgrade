import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def shape(n, kind, cap):
    E = []
    if kind in ("path", "dpath", "cycle", "same"):
        E = [(i, i + 1) for i in range(1, n)]
        if kind == "dpath":
            for i in rng.sample(range(1, n), min(max(n // 3, 1), n - 1, cap - (n - 1))) if n > 1 else []:
                E.append((i + 1, i))
        if kind == "cycle" and n > 2:
            E.append((n, 1))
    elif kind == "star":
        E = [(1, i) for i in range(2, n + 1)]
    elif kind == "tree":
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    elif kind == "rings":
        nxt = 2
        while nxt <= n:
            size = min(rng.randint(1, 4), n - nxt + 1)
            root = rng.randint(max(1, nxt - 3), nxt - 1)
            ring = [root] + list(range(nxt, nxt + size))
            nxt += size
            E += list(zip(ring, ring[1:]))
            if size > 1 or rng.random() < 0.4:
                E.append((ring[-1], root))
    elif kind == "sparse":
        E = [(rng.randint(max(1, i - 4), i - 1), i) for i in range(2, n + 1)]
        for _ in range(n // 4 + 1):
            if n > 1:
                u = rng.randint(1, n - 1)
                E.append((u, min(n, u + rng.randint(1, 6))))
    else:
        if n > 1:
            for _ in range(rng.randint(0, min(cap, n + n // 2))):
                E.append(tuple(rng.sample(range(1, n + 1), 2)))
    E = E[:cap]
    name = list(range(1, n + 1))
    rng.shuffle(name)
    ends = (name[0], name[n - 1])
    E = [(name[u - 1], name[v - 1]) for u, v in E]
    E = [(v, u) if rng.random() < 0.5 else (u, v) for u, v in E]
    rng.shuffle(E)
    return E, ends
shaped = {"any": "sparse", "tails": "dpath", "long": "path", "comb": "tree", "beads": "dpath", "hubs": "star"}.get(kind, kind)
E, ends = shape(n, shaped, 40000)
if kind == "comb":
    name = list(range(1, n + 1))
    rng.shuffle(name)
    half = n // 2
    E = [(name[i], name[i + 1]) for i in range(half - 1)] + [(name[rng.randrange(half)], name[i]) for i in range(half, n)]
    rng.shuffle(E)
q = rng.randint(1, 8) if n <= 20 else 15000
plans = []
for _ in range(q):
    a, b = rng.randint(1, n), rng.randint(1, n)
    x, y = rng.sample(range(1, n + 1), 2)
    if kind in ("long", "path", "cycle") and rng.random() < 0.6:
        a, b = ends
        if rng.random() < 0.5:
            a, b = b, a
    if rng.random() < 0.1:
        x, y = (a, b) if a != b else (x, y)
    plans.append((a, b, x, y))
print(n, len(E), q)
for u, v in E:
    print(u, v)
for p in plans:
    print(*p)
