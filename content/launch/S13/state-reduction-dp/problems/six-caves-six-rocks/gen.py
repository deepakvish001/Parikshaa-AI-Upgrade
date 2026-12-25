import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kinds, top, shape = A[1], A[2], A[3], A[4], A[5]
kinds = min(kinds, n)
kind = [rng.randint(1, kinds) for _ in range(n)]
worth = [rng.randint(1, top) for _ in range(n)]
roads = set()


def road(u, v):
    if u != v and len(roads) < m:
        roads.add((min(u, v), max(u, v)))


if shape == "line":
    kind = [i % kinds + 1 for i in range(n)]
    for i in range(1, n):
        road(i - 1, i)
elif shape == "hubs":
    # a few hubs, many middle caves, and a group of rich caves of one kind that every middle cave can see
    h, r = 8, 12 if n > 1000 else 2
    if n <= 1000:
        h = 4
    for i in range(h):
        kind[i] = i % 4 + 1
        worth[i] = rng.randint(1, max(1, top // 9))
    for i in range(h, h + r):
        kind[i] = min(5, kinds)
        worth[i] = top - rng.randint(0, top // 50)
    for i in range(h + r, n):
        kind[i] = rng.randint(min(6, kinds), kinds)
        worth[i] = rng.randint(1, max(1, top // 9))
    for i in range(h):
        for j in range(i + 1, h):
            road(i, j)
    for x in range(h + r, n):
        for i in range(h + r):
            road(i, x)
elif shape == "trap":
    # one middle tunnel 0-1; both sides have rich halves that share kinds with the other side
    kind[0], kind[1] = 1, 2
    road(0, 1)
    ends = list(range(2, 2 + max(2, n // 3)))
    mids = list(range(2 + max(2, n // 3), n))
    for i in ends:
        worth[i] = rng.randint(top // 2 + 1, top)
    for x in mids:
        road(rng.randint(0, 1), x)
        for i in rng.sample(ends, min(len(ends), rng.randint(3, 7))):
            road(i, x)
elif shape == "star":
    for i in range(1, n):
        road(0, i)
elif shape == "layers":
    # six layers, each of its own kind, tunnels only between layers that follow each other
    for i in range(n):
        kind[i] = i % 6 + 1 if kinds >= 6 else i % kinds + 1
    for _ in range(4 * m):
        u = rng.randrange(n)
        v = rng.randrange(n)
        if abs(u % 6 - v % 6) == 1:
            road(u, v)
elif shape == "fork":
    # one middle tunnel 0-1; every neighbour has two ends: a rich one, always of the same kind, and a plain one
    t = (n - 2) // 6
    kind = [i % n + 1 for i in range(n)]
    road(0, 1)
    for i in range(2, 2 + 2 * t):
        worth[i] = rng.randint(1, max(1, top // 9))
        road(i % 2, i)
        road(i, i + 2 * t)
        kind[i + 2 * t] = 3 + 2 * t
        worth[i + 2 * t] = top - rng.randint(0, top // 9)
        road(i, i + 4 * t)
        worth[i + 4 * t] = rng.randint(1, top // 2)
elif shape == "single":
    kind = [i + 1 for i in range(n)]
if shape not in ("line", "star", "layers", "fork"):
    whole = n * (n - 1) // 2
    tries = 0
    while len(roads) < min(m, whole) and tries < 6 * m:
        tries += 1
        road(rng.randrange(n), rng.randrange(n))
if not roads:
    road(0, 1)
name = perm(n)
new_kind, new_worth = [0] * n, [0] * n
for i in range(n):
    new_kind[name[i] - 1], new_worth[name[i] - 1] = kind[i], worth[i]
rows = [(name[u], name[v]) if rng.random() < 0.5 else (name[v], name[u]) for u, v in sorted(roads)]
rng.shuffle(rows)
print(n, len(rows))
print(*new_kind)
print(*new_worth)
for u, v in rows:
    print(u, v)
