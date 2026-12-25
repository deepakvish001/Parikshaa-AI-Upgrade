import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
lanes = []
k = 0
def pair():
    u, v = rng.sample(range(1, n + 1), 2)
    return u, v
def path(order, low, high):
    for x, y in zip(order, order[1:]):
        lanes.append((x, y, rng.randint(low, high)))
if n > 1:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind == "random":
        k = rng.randint(0, 4)
        for _ in range(rng.randint(1, 2 * n)):
            u, v = pair()
            lanes.append((u, v, rng.randint(1, 9)))
    elif kind == "path":
        k = rng.randint(0, n)
        path(order, 1, 9)
    elif kind == "spurs":
        cut = max(2, n // 2 + 1)
        k = rng.randint(1, n)
        path(list(range(1, cut)) + [n], 5, 9)
        for v in range(cut, n):
            lanes.append((rng.randint(1, cut - 1), v, rng.randint(1, 3)))
    elif kind == "free":
        k = rng.randint(n, 2 * n)
        path(order, 1, 9)
        for v in range(1, n):
            w = rng.randint(v + 1, n)
            lanes.append((v, w, rng.randint(1, 9)))
    elif kind == "broken":
        k = rng.randint(0, 3)
        for _ in range(n):
            u, v = rng.sample(range(1, n), 2) if n > 2 else (1, 2)
            if n > 2:
                lanes.append((u, v, rng.randint(1, 9)))
    elif kind == "dense":
        k = rng.randint(0, 3)
        for u in range(1, n + 1):
            for v in range(u + 1, n + 1):
                if rng.random() < 0.6:
                    lanes.append((u, v, rng.randint(1, 30)))
    elif kind == "big":
        k = rng.randint(0, 6)
        path(order[:: max(1, n // 40)] + [n] if n > 100 else order, 1, 10**9)
        lanes = [t for t in lanes if t[0] != t[1]]
        while len(lanes) < 40000:
            u, v = pair()
            lanes.append((u, v, rng.randint(1, 10**9)))
    elif kind == "line":
        k = rng.choice([0, 3000, n // 2])
        path(list(range(1, n + 1)), 1, 10**9)
    elif kind == "ladder":
        k = n // 2
        path(list(range(1, n + 1)), 10**8, 10**9)
        for v in range(1, n + 1, 3):
            u = v + 1 if v < n else v - 1
            lanes.append((v, u, rng.randint(1, 1000)))
    elif kind == "cluster":
        k = 0
        for v in range(1, n - 1):
            lanes.append((v, v + 1, 1))
        lanes.append((n - 1, n, 10**9))
        while len(lanes) < 40000:
            u, v = rng.sample(range(1, n), 2)
            lanes.append((u, v, rng.randint(2, 10**8)))
    else:
        k = 40000
        path(list(range(1, n + 1)), 10**9 - 1000, 10**9)
rng.shuffle(lanes)
print(n, len(lanes), k)
for u, v, h in lanes:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, h)
