import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def unit(a):
    s = math.sqrt(sum(x * x for x in a))
    return [x / s for x in a]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def look(C, at, roll):
    ahead = unit([a - c for a, c in zip(at, C)])
    side = unit(cross(ahead, [math.sin(roll), 0, math.cos(roll)]))
    R = [side, cross(ahead, side), ahead]
    return R, [-dot(r, C) for r in R]


out = [str(t)]
for _ in range(t):
    nn = n if kind == "full" else rng.randint(1, n)
    mm = m if kind == "full" else rng.randint(1, m)
    limit = rng.choice([0.5, 2, 5, 20])
    turn = rng.uniform(0, 6)
    C1 = [18 * math.cos(turn), 18 * math.sin(turn), rng.uniform(5, 9)]
    turn += rng.choice([-1, 1]) * rng.uniform(0.3, 2.2)
    C2 = [rng.uniform(12, 28) * math.cos(turn), rng.uniform(12, 28) * math.sin(turn), rng.uniform(5, 9)]
    target = [rng.uniform(-3, 3), rng.uniform(-3, 3), 0]
    if kind == "ahead":
        # camera 2 stands on the way of camera 1 to the crossing: camera 2 is inside photo 1
        C2 = [0.55 * a + 0.45 * b + rng.uniform(-0.6, 0.6) for a, b in zip(C1, target)]
    cams = []
    for C in (C1, C2):
        R, shift = look(C, [x + rng.uniform(-1, 1) for x in target], rng.uniform(-0.3, 0.3))
        if kind == "aside" and cams:
            R = cams[0][1]
            C = [a + rng.uniform(2, 5) * b for a, b in zip(C1, R[0])]
            shift = [-dot(r, C) for r in R]
        f = rng.uniform(300, 1500)
        k = [f, f * rng.uniform(0.9, 1.1), rng.uniform(300, 900), rng.uniform(200, 700)]
        if kind == "aside" and cams:
            k = cams[0][0]
        cams.append((k, R, shift))
        k = [float("%.4f" % x) for x in k]
    out.append("%d %d %g" % (nn, mm, limit))
    for k, R, shift in cams:
        out.append(" ".join("%.4f" % x for x in k))
        out += [" ".join("%.13f" % x for x in r) for r in R]
        out.append(" ".join("%.10f" % x for x in shift))
    rows = [[], []]
    want = max(nn, mm)
    while len(rows[0]) < want:
        P = [target[0] + rng.uniform(-7, 7), target[1] + rng.uniform(-7, 7), rng.uniform(0, 2)]
        pair = []
        for k, R, shift in cams:
            X = [dot(r, P) + s for r, s in zip(R, shift)]
            z = X[2] if abs(X[2]) > 0.5 else 0.5
            noise = rng.choice([0, 0.5, 1.5])
            u, v = k[0] * X[0] / z + k[2] + rng.gauss(0, noise), k[1] * X[1] / z + k[3] + rng.gauss(0, noise)
            pair.append((max(-19000, min(19000, u)), max(-19000, min(19000, v))))
        rows[0].append(pair[0])
        rows[1].append(pair[1] if rng.random() < 0.8 else (rng.uniform(0, 1200), rng.uniform(0, 900)))
    first, second = rows[0][:nn], rows[1][:mm]
    rng.shuffle(second)
    out += ["%.3f %.3f" % p for p in first + second]
print("\n".join(out))
