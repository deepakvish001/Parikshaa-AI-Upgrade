import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, L, C = A[1], A[2], A[3], A[4], A[5]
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
