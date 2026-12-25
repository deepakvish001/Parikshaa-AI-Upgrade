import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("walk", "shuffle", "bad", "tied", "swing"):
    steps = A[3]
    x = y = 0
    path = [(0, 0)]
    for i in range(steps):
        if kind == "tied":
            up = x == y and rng.random() < 0.5 or x < y
        elif kind == "swing":
            up = x - y < (1 if rng.random() < 0.5 else 2) if rng.random() < 0.8 else rng.random() < 0.5
        else:
            up = rng.random() < 0.5
        x, y = x + up, y + (not up)
        path.append((int(x), int(y)))
    photos = [rng.choice(path) for _ in range(n - 1)] + [path[-1]]
    if kind == "bad":
        i = rng.randrange(n)
        p, q = photos[i]
        photos[i] = (p + rng.randint(0, 2), max(0, q - rng.randint(0, 2)))
elif kind == "far":
    step = 10**9 // n
    photos = [(i * step, i * step + rng.randint(-2, 2) if i < n else i * step) for i in range(1, n + 1)]
    photos = [(max(0, p), max(0, q)) for p, q in photos]
elif kind == "onegap":
    top = 10**9 - A[3]
    photos = [(top, top - rng.randint(0, 1))] * n
elif kind == "pairs":
    photos = []
    x = y = 0
    for i in range(n):
        x += rng.randint(0, 40000)
        y = max(y, x + rng.randint(-3, 3))
        photos.append((x, y))
else:
    top = 10**9
    photos = [(rng.randint(0, top), rng.randint(0, top)) for _ in range(n)]
rng.shuffle(photos)
print(n)
for p, q in photos:
    print(p, q)
