import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ropes = []
def add(a, b):
    if a == b:
        return
    d = (b[0] - a[0], b[1] - a[1])
    for c, e in ropes:
        s = (e[0] - c[0], e[1] - c[1])
        if d[0] * s[1] - d[1] * s[0] == 0 and d[0] * (c[1] - a[1]) - d[1] * (c[0] - a[0]) == 0:
            axis = 0 if d[0] else 1
            lo = max(min(a[axis], b[axis]), min(c[axis], e[axis]))
            hi = min(max(a[axis], b[axis]), max(c[axis], e[axis]))
            if hi > lo:
                return
    ropes.append((a, b))
def rnd(c):
    return (rng.randint(-c, c), rng.randint(-c, c))
tries = 0
c = 10000
if kind in ("small", "tiny"):
    c = 3 if kind == "small" else 2
    while len(ropes) < n and tries < 4000:
        tries += 1
        add(rnd(c), rnd(c))
elif kind == "star":
    while len(ropes) < n and tries < 4000:
        tries += 1
        p = rnd(3)
        q = rnd(2)
        add((q[0] - p[0], q[1] - p[1]), (q[0] + p[0], q[1] + p[1]))
elif kind == "close":
    y = 0
    while len(ropes) < n and tries < 400:
        tries += 1
        q = rng.randint(9000, 10000)
        add((-10000, y), (10000, y))
        add((0, y - 1), (1, y + q))
        add((0, y - 1), (1, y + q - 1))
        y += 10002
        if y > 1:
            break
    add((-10000, -10000), (10000, -10000))
    add((0, -10000), (1, -1))
elif kind == "grid":
    half = n // 2
    for i in range(half):
        add((-c, -c + 20 * i), (c, -c + 20 * i + 1))
        add((-c + 20 * i, -c), (-c + 20 * i + 1, c))
else:
    while len(ropes) < n:
        a = (rng.randint(-c, -c + 500), rng.randint(-c, c))
        b = (rng.randint(c - 500, c), rng.randint(-c, c))
        ropes.append((a, b))
rng.shuffle(ropes)
ropes = ropes[:n]
print(len(ropes))
for a, b in ropes:
    if rng.random() < 0.5:
        a, b = b, a
    print(a[0], a[1], b[0], b[1])
