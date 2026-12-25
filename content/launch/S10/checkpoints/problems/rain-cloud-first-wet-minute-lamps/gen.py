import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, size = A[1], A[2], A[3], A[4]
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
def hull_of(pts):
    pts = sorted(set(pts))
    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and cross(out[-2], out[-1], p) <= 0:
                out.pop()
            out.append(p)
        return out
    return half(pts)[:-1] + half(pts[::-1])[:-1]
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
def fill(corners, n):
    edges = []
    for i, a in enumerate(corners):
        b = corners[(i + 1) % len(corners)]
        g = gcd(abs(b[0] - a[0]), abs(b[1] - a[1]))
        edges.append((a, b, g))
    spare = [(i, k) for i, (a, b, g) in enumerate(edges) for k in range(1, g)]
    extra = rng.sample(spare, max(0, min(len(spare), n - len(corners))))
    chosen = [[] for _ in edges]
    for i, k in extra:
        chosen[i].append(k)
    out = []
    for i, (a, b, g) in enumerate(edges):
        out.append(a)
        for k in sorted(chosen[i]):
            out.append((a[0] + (b[0] - a[0]) // g * k, a[1] + (b[1] - a[1]) // g * k))
    return out
vx = vy = 0
while vx == 0 and vy == 0:
    vmax = 3 if size <= 8 else 100
    vx, vy = rng.randint(-vmax, vmax), rng.randint(-vmax, vmax)
if kind == "axis":
    vx, vy = rng.choice([(1, 0), (0, 1), (-1, 0), (0, -1)])
if kind == "square":
    c = [(-size, -size), (size, -size), (size, size), (-size, size)]
    if rng.random() < 0.5 or size > 8:
        vx, vy = rng.choice([(1, 0), (0, 1), (1, 1), (-1, 0)])
elif kind == "round":
    steps = []
    reach = 1
    while len(steps) < 4 * 500:
        for x in range(1, reach + 1):
            y = reach + 1 - x
            if gcd(x, y) == 1:
                steps += [(x, y), (-y, x), (-x, -y), (y, -x)]
        reach += 1
        if sum(abs(a) for a, b in steps) > 30000:
            break
    import math
    steps.sort(key=lambda p: math.atan2(p[1], p[0]))
    at = (0, 0)
    c = []
    for dx, dy in steps:
        c.append(at)
        at = (at[0] + dx, at[1] + dy)
    mx = (max(p[0] for p in c) + min(p[0] for p in c)) // 2
    my = (max(p[1] for p in c) + min(p[1] for p in c)) // 2
    c = hull_of([(p[0] - mx, p[1] - my) for p in c])
elif kind == "thin":
    while True:
        a = (rng.randint(-size, size), rng.randint(-size, size))
        b = (rng.randint(-size, size), rng.randint(-size, size))
        d = (max(-size, min(size, b[0] + rng.randint(-1, 1))), max(-size, min(size, b[1] + rng.randint(-1, 1))))
        c = hull_of([a, b, d])
        if len(c) >= 3:
            break
else:
    while True:
        c = hull_of([(rng.randint(-size, size), rng.randint(-size, size)) for _ in range(rng.randint(3, 40 if size > 8 else 8))])
        if len(c) >= 3:
            break
if len(c) < n:
    c = fill(c, n)
start = rng.randrange(len(c))
c = c[start:] + c[:start]
def clip(v):
    return max(-10000, min(10000, v))
lamps = []
box = size if size <= 8 else 10000
for _ in range(q):
    r = rng.random()
    if r < 0.25:
        lamps.append((rng.randint(-box, box), rng.randint(-box, box)))
    else:
        a = rng.choice(c)
        b = rng.choice(c) if r < 0.7 else a
        k = rng.random()
        t = rng.choice([0, 1, 2, 3, rng.randint(0, 40)]) if size <= 8 else rng.randint(0, max(1, 20000 // max(abs(vx), abs(vy))))
        px = a[0] + round((b[0] - a[0]) * k) + t * vx
        py = a[1] + round((b[1] - a[1]) * k) + t * vy
        if rng.random() < 0.3:
            px += rng.randint(-1, 1)
            py += rng.randint(-1, 1)
        if size <= 8:
            px, py = max(-20, min(20, px)), max(-20, min(20, py))
        lamps.append((clip(px), clip(py)))
print(len(c), q, vx, vy)
for p in c:
    print(*p)
for p in lamps:
    print(*p)
