import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
def pct():
    return rng.randint(1, 100)
def good():
    return rng.randint(98, 100)
paths = []
s, t = 1, n
limit = 40000
if kind == "random":
    for _ in range(min(limit, rng.randint(0, 2 * n))):
        u, v = rng.sample(range(1, n + 1), 2)
        paths.append((u, v, pct()))
    s, t = rng.randint(1, n), rng.randint(1, n)
elif kind in ("connected", "strong", "coarse"):
    order = list(range(1, n + 1))
    rng.shuffle(order)
    def w():
        if kind == "strong":
            return good()
        if kind == "coarse":
            return rng.choice([0, 50, 90, 100])
        return rng.randint(60, 100)
    for i in range(1, n):
        paths.append((order[rng.randrange(i)], order[i], w()))
    for _ in range(min(limit - len(paths), n)):
        u, v = rng.sample(range(1, n + 1), 2)
        paths.append((u, v, w()))
    s, t = order[0], order[-1]
elif kind == "cut":
    half = max(1, n // 2)
    paths = [(i, i + 1, pct()) for i in range(1, n) if i != half]
elif kind == "reverse":
    paths = [(i, i + 1, 100) for i in range(n - 1, 0, -1)]
    while len(paths) < min(limit, 2 * n - 1):
        u, v = rng.sample(range(1, n + 1), 2)
        paths.append((u, v, 1))
elif kind == "longwins":
    for i in range(1, n):
        paths.append((i, i + 1, 100 if i % 50 else 99))
    paths.append((1, n, 1))
    for i in range(1, n - 1, 2):
        paths.append((i, n, 1))
    paths = paths[:limit]
elif kind == "ladder":
    for i in range(1, n):
        paths.append((i, i + 1, good()))
    for i in range(1, n - 1):
        paths.append((i, i + 2, rng.randint(96, 99)))
    paths = paths[:limit]
elif kind == "same":
    s = t = rng.randint(1, n)
    for _ in range(n):
        u, v = rng.sample(range(1, n + 1), 2)
        paths.append((u, v, pct()))
if kind != "reverse":
    rng.shuffle(paths)
    paths = [(v, u, p) if rng.random() < 0.5 else (u, v, p) for u, v, p in paths]
print(n, len(paths), s, t)
for u, v, p in paths:
    print(u, v, p)
