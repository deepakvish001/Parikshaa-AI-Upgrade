import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind, m, k, q = A[1], A[2], A[3], A[4]
walls = []
def octagon(r, c):
    return [(r, -(r - c)), (r, r - c), (r - c, r), (-(r - c), r), (-r, r - c), (-r, -(r - c)), (-(r - c), -r), (r - c, -r)]
if kind == "small":
    for j in range(1, m + 1):
        t = rng.randrange(3)
        r = 4 * j
        if t == 0:
            walls.append([(-r, -r), (r, -r), (r, r), (-r, r)])
        elif t == 1:
            walls.append(octagon(r, rng.randint(1, 2)))
        else:
            walls.append([(0, -r), (r, 0), (0, r), (-r, 0)] if j == 1 else octagon(r, 1))
    ok = []
    last = -1
    for w in walls:
        inner = max(abs(a) + abs(b) for a, b in w)
        flat = min(max(abs(a), abs(b)) for a, b in w)
        ok.append(w)
    walls = ok
else:
    half = max(2, k // 2)
    lim, vs = 1, []
    while len(vs) < half:
        lim += 1
        vs = [(a, b) for a in range(-lim, lim + 1) for b in range(0, lim + 1) if (b > 0 or a > 0) and math.gcd(a, b) == 1]
    vs.sort(key=lambda v: abs(v[0]) + v[1])
    vs = sorted(vs[:half], key=lambda v: math.atan2(v[1], v[0]))
    vs = vs + [(-a, -b) for a, b in vs]
    px_, py_, base = 0, 0, []
    for a, b in vs:
        base.append((px_, py_))
        px_, py_ = px_ + a, py_ + b
    mx = min(p[0] for p in base) + max(p[0] for p in base)
    my = min(p[1] for p in base) + max(p[1] for p in base)
    base = [(2 * a - mx, 2 * b - my) for a, b in base]
    size = max(max(abs(a), abs(b)) for a, b in base)
    top = 9000000 // (size * m)
    for j in range(1, m + 1):
        g = j * top
        walls.append([(a * g, b * g) for a, b in base])
places = []
far = max(max(abs(u), abs(v)) for u, v in walls[-1]) + 2
for i in range(q):
    w = walls[rng.randrange(len(walls))]
    t = rng.randrange(len(w))
    a, b = w[t], w[(t + 1) % len(w)]
    mode = rng.randrange(6)
    g = math.gcd(b[0] - a[0], b[1] - a[1])
    s = rng.choice([0, g, rng.randint(0, g), 1, g - 1])
    on = (a[0] + (b[0] - a[0]) // g * s, a[1] + (b[1] - a[1]) // g * s)
    if mode <= 1:
        places.append(on)
    elif mode <= 3:
        places.append((on[0] + rng.randint(-1, 1), on[1] + rng.randint(-1, 1)))
    elif mode == 4:
        s = g + rng.randint(1, 3)
        places.append((a[0] + (b[0] - a[0]) // g * s, a[1] + (b[1] - a[1]) // g * s))
    else:
        places.append((rng.randint(-far, far), rng.randint(-far, far)))
rng.shuffle(walls)
print(len(walls))
for w in walls:
    s = rng.randrange(len(w))
    w = w[s:] + w[:s]
    if rng.random() < 0.5:
        w = w[::-1]
    print(len(w))
    for a, b in w:
        print(a, b)
print(len(places))
for a, b in places:
    print(max(-10**7, min(10**7, a)), max(-10**7, min(10**7, b)))
