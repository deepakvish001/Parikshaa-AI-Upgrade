import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd
n, kind = A[1], A[2]
pts = {}
def put(x, y, h):
    if (x, y) != (0, 0) and len(pts) < n and (x, y) not in pts:
        pts[(x, y)] = max(1, min(10**6, h))
dirs = [(1, 0), (0, 1), (-1, 0), (0, -1), (1, 1), (-1, -1), (2, 1), (-2, -1), (1, -3)]
if kind == "small":
    n = min(n, 40)
    while len(pts) < n:
        put(rng.randint(-3, 3), rng.randint(-3, 3), rng.randint(1, 9))
elif kind == "ray":
    dx, dy = rng.choice(dirs)
    for k in rng.sample(range(1, 3 * n + 1), n):
        put(k * dx, k * dy, rng.randint(1, 3 * k))
elif kind == "touch":
    base = rng.choice(dirs)
    other = (-base[0], -base[1])
    c = rng.randint(1, 5)
    while len(pts) < n:
        dx, dy = rng.choice([base, other])
        k = rng.randint(1, 2 * n)
        put(k * dx, k * dy, c * k + rng.choice([-1, 0, 0, 0, 1]))
elif kind == "star":
    while len(pts) < n:
        dx, dy = rng.choice(dirs)
        k = rng.randint(1, n)
        put(k * dx, k * dy, rng.randint(1, 30))
elif kind == "random":
    while len(pts) < n:
        put(rng.randint(-10**6, 10**6), rng.randint(-10**6, 10**6), rng.randint(1, 10**6))
elif kind == "grid":
    r = int(n ** 0.5) + 2
    while len(pts) < n:
        put(rng.randint(-r, r), rng.randint(-r, r), rng.randint(1, 100))
elif kind == "climb":
    for k in range(1, n + 1):
        put(k, 0, max(1, k * k // 1000))
elif kind == "flat":
    for k in range(10**6, 10**6 - n, -1):
        put(0, -k, k)
elif kind == "big":
    while len(pts) < n:
        k = rng.randint(1000, 10**6)
        put(-k, 0, rng.randint(1000, 10**6))
elif kind == "near":
    while len(pts) < n:
        x = rng.randint(980000, 10**6)
        put(x, x - rng.randint(1, 3), rng.randint(999000, 10**6))
items = list(pts.items())
rng.shuffle(items)
print(len(items))
for (x, y), h in items:
    print(x, y, h)
