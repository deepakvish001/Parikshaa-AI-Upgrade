import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def unit(a):
    s = math.sqrt(sum(x * x for x in a))
    return [x / s for x in a]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


out = [str(t)]
for _ in range(t):
    mm = m if kind == "full" else rng.randint(2, m)
    nn = n if kind == "full" else rng.randint(1, n)
    turn = rng.uniform(0, 6)
    cams = []
    out.append("%d %d" % (mm, nn))
    for j in range(mm):
        # the photos go round the field, some of them look away from it
        a = turn + 2.4 * j
        C = [rng.uniform(25, 40) * math.cos(a), rng.uniform(25, 40) * math.sin(a), rng.uniform(12, 30)]
        look = [rng.uniform(-6, 6), rng.uniform(-6, 6), 0]
        ahead = unit([look[i] - C[i] for i in range(3)])
        if j >= 2 and rng.random() < 0.25:
            ahead = [-x for x in ahead]
        side = unit(cross(ahead, [0, 0, 1]))
        down = cross(ahead, side)
        f = rng.uniform(500, 1500)
        cx, cy = rng.uniform(300, 900), rng.uniform(200, 700)
        P = []
        for r in ([f * side[i] + cx * ahead[i] for i in range(3)], [f * down[i] + cy * ahead[i] for i in range(3)], ahead):
            P.append(r + [-dot(r, C)])
        k = 1 if kind == "plain" else rng.choice([1, -1]) * 10 ** rng.uniform(-1, 1.3)
        shown = [["%.9f" % (x * k) for x in r] for r in P]
        out += [" ".join(r) for r in shown]
        cams.append(P)
    for _ in range(nn):
        noise = rng.choice([0, 1, 3])
        X = [rng.uniform(-10, 10), rng.uniform(-10, 10), rng.uniform(0, 6), 1]
        lie = kind == "lies" and rng.random() < 0.4
        if lie:
            # a place above the drone: all cameras that look down at the field have it behind them
            a = turn + rng.uniform(0, 6)
            X = [200 * math.cos(a), 200 * math.sin(a), rng.uniform(100, 160), 1]
        row = []
        for j, P in enumerate(cams):
            a, b, c = [dot(r, X) for r in P]
            hide = rng.random() < (0.55 if kind == "hidden" else 0.2)
            if hide or (c < 1 and not lie) or abs(c) < 5 or max(abs(a / c), abs(b / c)) > 15000:
                row.append("0 -1 -1")
            else:
                row.append("1 %.3f %.3f" % (a / c + rng.gauss(0, noise), b / c + rng.gauss(0, noise)))
        out.append(" ".join(row))
print("\n".join(out))
