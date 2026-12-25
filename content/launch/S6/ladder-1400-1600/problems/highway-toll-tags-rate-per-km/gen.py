import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, L, C = A[1], A[2], A[3], A[4], A[5]
if kind in ("ladder", "dear", "branch", "tempt"):
    # anti modes: many tag changes in a row, a better tag that only a dearer way brings, a shop off the
    # route that needs going back, and cheaper rates that are not worth their price
    shops = [(0, 0)] * n
    roads = []
    if kind == "ladder":
        roads = [(v, v + 1, L) for v in range(1, n)]
        for step in range(9):
            shops[step * (n // 9)] = (9 - step, rng.randint(1, C))
    elif kind == "dear":
        # towns 1 -> 2 directly, or by town 3 which sells rate 1; then a long road from 2 to n
        shops[2] = (1, C)
        roads = [(1, 2, 1), (1, 3, L), (3, 2, L)]
        chain = [2] + list(range(4, n + 1))
        roads += [(a, b, L) for a, b in zip(chain, chain[1:])]
    elif kind == "branch":
        half = n // 2
        # main road 1 .. half then town n; a side road from 1 to the only shop
        main = list(range(1, half)) + [n]
        roads = [(a, b, L) for a, b in zip(main, main[1:])]
        side = [1] + list(range(half, n))
        roads += [(a, b, 1) for a, b in zip(side, side[1:])]
        shops[n - 2] = (1, C)
    else:
        roads = [(v, v + 1, rng.randint(1, L)) for v in range(1, n)]
        for i in range(n - 1):
            shops[i] = (rng.randint(1, 9), C - rng.randint(0, C // 2))
    rng.shuffle(roads)
    print(n, len(roads))
    for x in shops:
        print(*x)
    for x in roads:
        print(*x)
    sys.exit()
shops = []
for i in range(n):
    if rng.random() < 0.6:
        shops.append((rng.randint(1, 10), rng.randint(0, C)))
    else:
        shops.append((0, 0))
if kind == "chain":
    roads = [(v, v + 1, rng.randint(1, L)) for v in range(n - 1, 0, -1)]
else:
    roads = []
    if kind == "connected":
        roads = [(rng.randint(1, v - 1), v, rng.randint(1, L)) for v in range(2, n + 1)]
    while len(roads) < m:
        roads.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, L)))
    rng.shuffle(roads)
print(n, len(roads))
for x in shops:
    print(*x)
for x in roads:
    print(*x)
