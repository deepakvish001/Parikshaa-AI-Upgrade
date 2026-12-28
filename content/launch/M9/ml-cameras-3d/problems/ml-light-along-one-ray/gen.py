import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, s, b, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def unit(a):
    k = math.sqrt(sum(x * x for x in a))
    return [x / k for x in a]


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wall")
    nn, ss, bb = (n, s, b) if full else (rng.randint(1, n), rng.randint(1, s), rng.randint(1, b))
    near = rng.choice([0, 0.5, 2, 6])
    far = near + rng.choice([3, 10, 25])
    turn = rng.uniform(0, 6)
    C = [12 * math.cos(turn), 12 * math.sin(turn), rng.uniform(3, 9)]
    ahead = unit([rng.uniform(-2, 2) - C[0], rng.uniform(-2, 2) - C[1], 1 - C[2]])
    roll = rng.uniform(-0.4, 0.4)
    side = unit(cross(ahead, [math.sin(roll), 0, math.cos(roll)]))
    R = [side, cross(ahead, side), ahead]
    f = rng.uniform(200, 900)
    # a wide lens makes the rays at the border slanted
    lens = [f, f * rng.uniform(0.8, 1.2), rng.uniform(300, 500), rng.uniform(200, 400)]
    out.append("%d %d %d %g %g" % (nn, ss, bb, near, far))
    out.append(" ".join("%.4f" % x for x in lens))
    out += [" ".join("%.12f" % x for x in r) for r in R]
    out.append(" ".join("%.4f" % x for x in C))
    out.append(" ".join("%.2f" % rng.choice([0, 1, rng.random()]) for _ in range(3)))
    for _ in range(bb):
        z = rng.uniform(near, far)
        u, v = rng.uniform(0, 800), rng.uniform(0, 600)
        d = [(u - lens[2]) / lens[0], (v - lens[3]) / lens[1], 1]
        m = [C[k] + z * sum(R[i][k] * d[i] for i in range(3)) for k in range(3)]
        if kind == "thin":
            r, a = rng.uniform(0.01, 0.2), 10 ** rng.uniform(-3, 1)
        elif kind == "wall":
            r, a = rng.uniform(0.5, 3), 10 ** rng.uniform(2, 6)
        else:
            r, a = rng.uniform(0.4, 4), 10 ** rng.uniform(-2, 0.7)
        out.append(" ".join("%.4f" % x for x in m) + " %.4f %.5f " % (r, a) + " ".join("%.2f" % rng.random() for _ in range(3)))
    out += ["%.2f %.2f" % (rng.uniform(0, 800), rng.uniform(0, 600)) for _ in range(nn)]
print("\n".join(out))
