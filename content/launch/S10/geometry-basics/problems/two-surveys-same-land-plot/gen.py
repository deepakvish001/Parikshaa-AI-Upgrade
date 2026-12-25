import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
def monotone(k, width, height):
    xs = sorted(rng.sample(range(1, width), k - 2))
    top, bottom = [], []
    for x in xs:
        if rng.random() < 0.5:
            top.append((x, rng.randint(1, height)))
        else:
            bottom.append((x, -rng.randint(1, height)))
    return [(0, 0)] + bottom + [(width, 0)] + top[::-1]
def relist(p, extras, scale_ok=True):
    q = []
    k = len(p)
    for i in range(k):
        a, b = p[i], p[(i + 1) % k]
        q.append(a)
        dx, dy = b[0] - a[0], b[1] - a[1]
        g = math.gcd(dx, dy)
        if g > 1 and rng.random() < extras:
            for t in sorted(set(rng.randint(1, g - 1) for j in range(2))):
                q.append((a[0] + dx // g * t, a[1] + dy // g * t))
    s = rng.randrange(len(q))
    q = q[s:] + q[:s]
    if rng.random() < 0.5:
        q.reverse()
    return q
def out(a, b):
    for p in (a, b):
        print(len(p))
        for x, y in p:
            print(x, y)
M = 60
change = kind.split("-")[0]
big = kind.endswith("-big")
huge = kind.endswith("-long")
if change == "sides":
    cx = rng.randint(2, 6)
    base = [(0, 0), (8, 0), (8, 8), (cx, rng.choice([3, 4, 5])), (0, 8)]
    ix, iy = base[3]
    other = [(0, 0), (ix, iy), (8, 0), (8, 8), (0, 8)]
    f = M * rng.randint(1, 100)
    base = [(x * f, y * f) for x, y in base]
    other = [(x * f, y * f) for x, y in other]
    out(relist(base, 0.7), relist(other, 0.7))
else:
    if big:
        k = n
        xs = 2 * k
        p = monotone(k, 3 * 10**4, 10**4)
        p = [(x * 30000, y * 30000) for x, y in p]
    elif huge:
        k = max(3, n // 40)
        p = [(x * 15000000, y * 15000000) for x, y in [(0, 0), (60, 0), (60, 60), (0, 60)]]
    else:
        k = max(4, n)
        p = monotone(k, max(k + 2, 8), 4)
        p = [(x * M, y * M) for x, y in p]
    q = list(p)
    if change == "moved":
        i = rng.randrange(1, len(q)) if len(q) > 1 else 0
        while q[i][1] == 0:
            i = rng.randrange(len(q))
        x, y = q[i]
        q[i] = (x, y + (1 if y > 0 else -1))
    elif change == "shifted":
        q = [(x + M, y) for x, y in q]
    elif change == "bump":
        a, b = q[0], q[1]
        mid = ((a[0] + b[0]) // 2, (a[1] + b[1]) // 2 - 1)
        if mid[0] > a[0] and mid[0] < b[0]:
            q.insert(1, mid)
    def fill(r):
        if huge:
            res = []
            for i in range(4):
                a, b = r[i], r[(i + 1) % 4]
                res.append(a)
                step = 900000000 // (n // 4 + 1)
                if a[0] == b[0] or a[1] == b[1]:
                    sx = (b[0] > a[0]) - (b[0] < a[0])
                    sy = (b[1] > a[1]) - (b[1] < a[1])
                    for t in range(1, n // 4):
                        res.append((a[0] + sx * step * t, a[1] + sy * step * t))
            s = rng.randrange(len(res))
            return res[s:] + res[:s]
        return relist(r, 0.0 if big else 0.5)
    out(fill(p), fill(q))
