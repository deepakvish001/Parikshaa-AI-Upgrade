import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pts = set()
def add(p):
    if len(pts) < n:
        pts.add(p)
B = 10**9
if kind == "small":
    while len(pts) < n:
        add((rng.randint(-3, 3), rng.randint(-3, 3)))
elif kind == "line":
    for i in range(n):
        add((i, 2 * i))
    
elif kind == "cross":
    add((0, 0))
    i = 1
    while len(pts) < n:
        for u, v in ((2, 1), (-1, 2), (-2, -1), (1, -2)):
            add((u * i, v * i))
        i += 1
elif kind == "tilt":
    s = 1
    while s * s < n:
        s += 1
    w = (B // (2 * s * 7)) or 1
    for i in range(s):
        for j in range(s):
            add(((3 * i - 2 * j) * w, (2 * i + 3 * j) * w))
elif kind == "grid":
    s = 1
    while s * s < n:
        s += 1
    for i in range(s):
        for j in range(s):
            add((i, j))
elif kind == "circle":
    base = [(u, v) for u in range(-65, 66) for v in range(-65, 66) if u * u + v * v == 4225]
    k = 1
    while len(pts) < n:
        for u, v in base:
            add((u * k, v * k))
        add((0, 0)) if k == 1 else None
        k += 1
else:
    while len(pts) < n:
        add((rng.randint(-B, B), rng.randint(-B, B)))
pts = sorted(pts)
rng.shuffle(pts)
print(len(pts))
for u, v in pts:
    print(u, v)
