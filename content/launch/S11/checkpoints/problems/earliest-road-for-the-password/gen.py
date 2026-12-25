import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n, m, q, bits = A[1], A[2], A[3], A[4], A[5]
top = (1 << bits) - 1
roads = []
names = perm(n)
def mark():
    return rng.randint(0, top)
if kind == "random":
    for _ in range(m):
        roads.append((rng.randint(1, n), rng.randint(1, n), mark()))
elif kind == "tree":
    order = list(range(1, n))
    rng.shuffle(order)
    for i in order[:m]:
        roads.append((names[i], names[rng.randrange(i)], mark()))
    while len(roads) < m:
        roads.append((rng.randint(1, n), rng.randint(1, n), mark()))
elif kind == "late":
    half = n // 2
    for side in (0, half):
        size = half if side == 0 else n - half
        for i in range(1, size):
            if len(roads) < m - 1:
                roads.append((names[side + i], names[side + rng.randrange(i)], mark()))
    bit = 0
    while len(roads) < m - 1:
        v = names[rng.randrange(half, n)] if n > half else names[0]
        roads.append((v, v, 1 << (bit % bits)))
        bit += 1
    roads.append((names[0], names[n - 1], mark()))
    roads = roads[:m]
elif kind == "path":
    for i in range(1, n):
        if len(roads) < m:
            roads.append((names[i - 1], names[i], mark()))
    bit = 0
    while len(roads) < m:
        v = names[rng.randrange(n)]
        roads.append((v, v, 1 << (bit % bits)))
        bit += 1
elif kind == "blocks":
    size = max(2, n // 8)
    while len(roads) < m:
        block = rng.randrange((n + size - 1) // size)
        lo = block * size
        hi = min(n, lo + size) - 1
        if rng.random() < 0.04:
            roads.append((names[rng.randrange(n)], names[rng.randrange(n)], mark()))
        else:
            roads.append((names[rng.randint(lo, hi)], names[rng.randint(lo, hi)], 1 << rng.randrange(bits)))
m = len(roads)
value = [0] * (n + 1)
near = [[] for _ in range(n + 1)]
for u, v, w in roads:
    near[u].append((v, w))
    near[v].append((u, w))
seen = set()
for s in range(1, n + 1):
    if s not in seen:
        seen.add(s)
        todo = [s]
        for x in todo:
            for y, w in near[x]:
                if y not in seen:
                    seen.add(y)
                    value[y] = value[x] ^ w
                    todo.append(y)
print(n, m, q)
for u, v, w in roads:
    print(u, v, w)
for _ in range(q):
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    if kind == "late" and rng.random() < 0.8:
        a = names[rng.randrange(max(1, n // 2))]
        b = names[rng.randrange(max(1, n // 2))]
    if rng.random() < 0.08:
        b = a
    roll = rng.random()
    if roll < 0.45:
        c = value[a] ^ value[b]
        for _ in range(rng.randint(0, 4)):
            if roads:
                u, v, w = roads[rng.randrange(m)]
                c ^= value[u] ^ value[v] ^ w
    elif roll < 0.55:
        c = 0
    else:
        c = mark()
    print(a, b, c)
