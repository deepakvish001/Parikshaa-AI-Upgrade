import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
roads = []


def add(u, v, w):
    if len(roads) < m and u != v:
        roads.append((u, v, w))


if kind == "path":
    for i in range(n - 1, 0, -1):
        add(i, i + 1, rng.randint(1, top))
elif kind == "shortcut":
    add(1, n, top)
    for i in range(1, n - 1):
        add(i, i + 1, 1)
    add(n - 1, n, 1)
    for i in range(1, n - 2, 2):
        add(i, i + 2, 5)
elif kind == "ladder":
    for i in range(1, n - 1, 2):
        add(i, i + 1, top)
        add(i, i + 2, top)
        add(i + 1, i + 2, top)
    add(n - 1, n, top)
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i, rng.randint(1, top))
    while len(roads) < m:
        add(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
elif kind == "unreach":
    cut = max(1, n // 2)
    while len(roads) < m and cut >= 2:
        add(rng.randint(1, cut), rng.randint(1, cut), rng.randint(1, top))
else:
    order = list(range(2, n))
    rng.shuffle(order)
    chain = [1] + order + [n]
    if kind != "sparse":
        for i in range(1, n):
            add(chain[rng.randint(max(0, i - 3), i - 1)], chain[i], top if kind == "equal" else rng.randint(1, top))
    while len(roads) < m:
        w = top if kind == "equal" else rng.randint(top - 5, top) if kind == "big" else rng.randint(1, top)
        add(rng.randint(1, n), rng.randint(1, n), w)
    if kind == "random":
        rng.shuffle(roads)
print(n, len(roads))
for road in roads:
    print(*road)
