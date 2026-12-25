import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, h = A[1], A[2], A[3], A[4]
if h < 0:
    h = rng.randint(0, n)
roads = []
colour = [rng.randint(0, 1) for _ in range(n + 1)]
if kind == "free":
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        roads.append((u, v, rng.randint(0, 1)))
elif kind in ("ok", "clash"):
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        roads.append((u, v, colour[u] ^ colour[v]))
    if kind == "clash" and roads:
        i = rng.randrange(len(roads))
        u, v, c = roads[i]
        roads.append((v, u, 1 - c))
else:
    sizes = []
    left = n
    step = 1
    while left > 0:
        if kind == "stairs":
            size = step
        elif kind == "equal":
            size = m
        else:
            size = rng.randint(1, m)
        step += 1
        size = min(size, left)
        sizes.append(size)
        left -= size
    name = list(range(1, n + 1))
    rng.shuffle(name)
    at = 0
    for size in sizes:
        block = name[at:at + size]
        at += size
        for i in range(1, size):
            u = block[i]
            v = block[rng.randrange(i)]
            c = colour[u] ^ colour[v] if kind == "groups" else 0
            roads.append((u, v, c))
    rng.shuffle(roads)
print(n, len(roads), h)
for r in roads:
    print(*r)
