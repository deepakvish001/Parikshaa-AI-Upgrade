import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, K, top, price, kind = A[1], A[2], A[3], A[4], A[5], A[6]
cost = [[rng.randint(0, top) for _ in range(K + 1)] for _ in range(n)]
links = []
def pair():
    return rng.sample(range(1, n + 1), 2)
if kind in ("random", "below", "above", "tight"):
    while n > 1 and len(links) < m:
        i, j = pair()
        d = rng.randint(-K, K)
        if kind == "below":
            d = -rng.randint(max(1, K // 2), K)
        if kind == "above":
            d = rng.randint(0, K)
        if kind == "tight":
            d = rng.randint(-1, 1)
        links.append((i, j, d, rng.randint(0, price)))
if kind == "valley":
    # cheap seconds at both ends, costly ones between: signals must jump together
    for i in range(n):
        for x in range(K + 1):
            cost[i][x] = top // 2 + rng.randint(0, top // 2)
        cost[i][0] = rng.randint(0, top // 9)
        cost[i][K] = rng.randint(0, top // 9)
    cost[0][0] = top
    while n > 1 and len(links) < m:
        i, j = pair()
        links.append((i, j, rng.randint(-1, 1), price))
if kind == "ring":
    for i in range(1, n + 1):
        if n > 1:
            links.append((i, i % n + 1, rng.randint(-2 if K > 1 else -1, 1), rng.randint(1, max(1, price))))
    while n > 1 and len(links) < m:
        i, j = pair()
        links.append((i, j, rng.randint(-K, K), rng.randint(0, price)))
if kind == "edge":
    # the extreme shifts
    while n > 1 and len(links) < m:
        i, j = pair()
        links.append((i, j, rng.choice([-K, K, 1 - K, K - 1, 0]), rng.randint(0, price)))
if kind == "holes":
    # cheap seconds with very expensive ones between them
    for i in range(n):
        for x in range(K + 1):
            cost[i][x] = rng.randint(1, max(1, top // 9)) if rng.random() < 0.5 else top
    while n > 1 and len(links) < m:
        i, j = pair()
        links.append((i, j, rng.randint(-2, 2) if K > 1 else 0, rng.randint(1, price)))
if kind == "huge":
    cost = [[top - rng.randint(0, 9) for _ in range(K + 1)] for _ in range(n)]
    while n > 1 and len(links) < m:
        i, j = pair()
        links.append((i, j, -K, price))
links = links[:150]
print(n, len(links), K)
for row in cost:
    print(*row)
for r in links:
    print(*r)
