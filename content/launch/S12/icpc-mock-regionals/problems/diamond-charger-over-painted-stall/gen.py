import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
t, size, kind = A[1], A[2], A[3]
if kind == "fix":
    print(1)
    print(*A[4:11])
print(t) if kind != "fix" else None
for _ in range(t if kind != "fix" else 0):
    if kind == "huge":
        cx, cy = rng.randint(-5, 5), rng.randint(-5, 5)
        r = max(1, size - rng.randint(0, 9))
        xs = sorted([rng.randint(-size, 0), rng.randint(1, size)])
        ys = sorted([rng.randint(-size, 0), rng.randint(1, size)])
    elif kind == "cover":
        cx, cy = rng.randint(-size, size), rng.randint(-size, size)
        r = size
        xs, ys = [-size, size], [-size, size]
    elif kind == "far":
        cx, cy = rng.choice([-size, size]), rng.choice([-size, size])
        r = rng.randint(1, size)
        xs = sorted(rng.sample(range(-size, size + 1), 2))
        ys = sorted(rng.sample(range(-size, size + 1), 2))
    elif kind == "quad":
        cx, cy, r = 0, 0, size
        xs = sorted(rng.sample(range(size // 3, size), 2))
        ys = sorted(rng.sample(range(size // 3, size), 2))
    else:
        cx, cy = rng.randint(-size, size), rng.randint(-size, size)
        r = rng.randint(1, size)
        xs = sorted(rng.sample(range(-size, size + 1), 2))
        ys = sorted(rng.sample(range(-size, size + 1), 2))
    print(cx, cy, r, xs[0], ys[0], xs[1], ys[1])
