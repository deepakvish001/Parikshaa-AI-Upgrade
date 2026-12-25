import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, q = A[2], A[3], A[4]
roads = []
asks = None


def pair(lo, hi):
    a, b = rng.sample(range(lo, hi + 1), 2)
    return (a, b)


if kind == "random":
    roads = [pair(1, n) for _ in range(m)]
elif kind == "bipartite":
    half = n // 2
    roads = [(rng.randint(1, half), rng.randint(half + 1, n)) for _ in range(m)]
elif kind == "lateodd":
    half = n // 2
    roads = [(rng.randint(1, half), rng.randint(half + 1, n)) for _ in range(m - 1)]
    roads.append((1, 2) if half >= 2 else (1, n))
elif kind == "clusters":
    block = max(3, n // 8)
    groups = [list(range(s, min(n, s + block - 1) + 1)) for s in range(1, n + 1, block)]
    for g in groups:
        for i in range(1, len(g)):
            roads.append((g[i], g[rng.randrange(i)]))
        if len(g) >= 3 and rng.random() < 0.6:
            roads.append((g[0], g[1]))
            roads.append((g[1], g[2]))
            roads.append((g[2], g[0]))
    rng.shuffle(roads)
    while len(roads) < m:
        roads.append(pair(1, n))
    roads = roads[:m]
elif kind == "oddfirst":
    roads = [(1, 2), (2, 3), (3, 1)]
    for i in range(4, n + 1):
        roads.append((i, rng.randint(max(4, i - 3), i - 1) if i > 4 else 4) if i > 4 else (4, rng.randint(5, n)))
    roads = roads[: m - 1] + [(4, 1)]
elif kind == "path":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    roads = [(order[i], order[i + 1]) for i in range(n - 1)]
    rng.shuffle(roads)
    roads = roads[:m]
elif kind == "star":
    roads = [(1, i) for i in range(2, n + 1)][: m - 1]
    roads.append((2, 3))
elif kind == "halves":
    roads = []
    half = n // 2
    for i in range(2, half + 1):
        roads.append((i, i - 1))
    for i in range(half + 2, n + 1):
        roads.append((i, i - 1))
    rng.shuffle(roads)
    roads = roads[: m - 1]
    roads.append((1, half + 1))
    asks = [(rng.randint(1, half), rng.randint(half + 1, n)) for _ in range(q)]
elif kind == "double":
    roads = []
    step = 1
    while step < n:
        for s in range(1, n + 1 - step, 2 * step):
            roads.append((s, s + step))
        if step == 2:
            roads.append((1, 3))
        step *= 2
    roads = roads[:m]
if asks is None:
    asks = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(q)]
print(n, len(roads), len(asks))
for u, v in roads:
    print(u, v)
for a, b in asks:
    print(a, b)
