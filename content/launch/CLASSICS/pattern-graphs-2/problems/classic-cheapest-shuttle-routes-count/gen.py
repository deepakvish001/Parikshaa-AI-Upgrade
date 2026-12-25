import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, w, kind = A[1], A[2], A[3], A[4]
roads = []
seen = set()


def road(u, v, t):
    if u != v and (min(u, v), max(u, v)) not in seen:
        seen.add((min(u, v), max(u, v)))
        roads.append((u, v, t))


if kind == "random":
    for i in range(2, n + 1):
        road(rng.randrange(max(1, i - 6), i), i, rng.randint(1, w))
    most = min(m, n * (n - 1) // 2)
    while len(roads) < most:
        road(rng.randint(1, n), rng.randint(1, n), rng.randint(1, w))
elif kind == "scatter":
    for _ in range(min(m, n * (n - 1) // 2)):
        road(rng.randint(1, n), rng.randint(1, n), rng.randint(1, w))
elif kind == "diamonds":
    # 1 - two side venues - the next joint, again and again: the count doubles each time
    joint = 1
    while joint + 3 <= n:
        for side in (joint + 1, joint + 2):
            road(joint, side, w)
            road(side, joint + 3, w)
        joint += 3
    for x in range(joint, n):
        road(x, x + 1, w)
elif kind == "layers":
    # venues in layers of 4, every venue joined to every venue of the next layer
    width = 4
    layer = [[1]]
    x = 2
    while x + width <= n:
        layer.append(list(range(x, x + width)))
        x += width
    layer.append([n])
    for a, b in zip(layer, layer[1:]):
        for u in a:
            for v in b:
                road(u, v, w)
elif kind == "shortcut":
    # a cheap line, and slow direct roads from venue 1 that are found first
    for i in range(1, n):
        road(i, i + 1, 1)
    for i in range(3, n + 1):
        road(1, i, min(10**9, i - 1 + rng.randint(0, 1) * w))
elif kind == "cut":
    # venue n is on its own
    for i in range(2, n):
        road(rng.randrange(1, i), i, rng.randint(1, w))
    for _ in range(max(0, m - n)):
        road(rng.randint(1, max(1, n - 1)), rng.randint(1, max(1, n - 1)), rng.randint(1, w))
roads = roads[:m]
rng.shuffle(roads)
print(n, len(roads))
for u, v, t in roads:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, t)
