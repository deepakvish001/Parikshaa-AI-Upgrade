import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
lanes = []
def add(u, v, w, c):
    lanes.append((u, v, w, c))
if kind == "hub":
    k = (m - 10) // 2
    for i in range(k):
        add(1, 2, i + 1, i + 1)
    for i in range(k):
        add(2, 3 + i % (n - 3), 10**6, rng.randint(1, k))
    add(3, n, 10**6, k + 1)
elif kind == "long":
    for i in range(1, n):
        add(i, i + 1, 10**6, 1 + i % 2)
elif kind == "switch":
    spine = (n + 1) // 2
    for i in range(1, spine):
        add(i, i + 1, rng.randint(1, 5), 1)
    for i in range(2, spine):
        side = spine + i - 1
        if side <= n:
            add(i, side, rng.randint(1, 5), 2)
            add(side, i, rng.randint(1, 5), 3)
    order = [1] + list(range(2, spine)) + [n, spine]
    name = {}
    used = set()
    for old, new in ((1, 1), (spine, n)):
        name[old] = new
        used.add(new)
    free = iter([x for x in range(1, n + 1) if x not in used])
    for old in range(1, n + 1):
        if old not in name:
            name[old] = next(free)
    lanes = [(name[u], name[v], w, c) for u, v, w, c in lanes]
elif kind == "twin":
    at = 1
    while at + 1 <= n:
        add(at, at + 1, 1, 1)
        add(at, at + 1, 2, 1)
        add(at, at + 1, rng.randint(3, 9), 2)
        if at + 2 <= n:
            add(at + 1, at + 2, 1, 1)
        at += 2
else:
    clubs = {"one": 1, "two": 2, "three": 3}.get(kind, max(3, m // 2))
    top = 10**6 if kind == "big" else 9
    if kind in ("path", "dense", "two", "three", "one", "big", "random", "noend"):
        order = list(range(2, n))
        rng.shuffle(order)
        order = [1] + order + [n]
        if kind != "noend":
            for i in range(n - 1):
                add(order[i], order[i + 1], rng.randint(1, top), rng.randint(1, min(clubs, 10**5)))
        while len(lanes) < m:
            u, v = rng.sample(range(1, n if kind == "noend" and n > 2 else n + 1), 2)
            add(u, v, rng.randint(1, top), rng.randint(1, min(clubs, 10**5)))
lanes = lanes[:m]
rng.shuffle(lanes)
print(n, len(lanes))
for u, v, w, c in lanes:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, w, c)
