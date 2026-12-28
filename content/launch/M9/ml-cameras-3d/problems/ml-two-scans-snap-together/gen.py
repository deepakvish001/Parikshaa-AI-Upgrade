import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def turn(angle, axis):
    s = math.sqrt(sum(x * x for x in axis))
    x, y, z = [a / s for a in axis]
    c, s = math.cos(angle), math.sin(angle)
    d = 1 - c
    return [[c + x * x * d, x * y * d - z * s, x * z * d + y * s], [y * x * d + z * s, c + y * y * d, y * z * d - x * s], [z * x * d - y * s, z * y * d + x * s, c + z * z * d]]


def times(M, p):
    return [sum(a * b for a, b in zip(r, p)) for r in M]


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fullflat")
    flat = kind in ("flat", "fullflat")
    mm = m if full else rng.randint(9, m)
    nn = n if full else rng.randint(7, n)
    side = math.ceil(math.sqrt(mm))
    morning = []
    spots = [(i, j) for i in range(side) for j in range(side)]
    rng.shuffle(spots)
    for i, j in spots[:mm]:
        # the ground with kerbs and parked cars on it, about one point in every square metre
        x, y = i - side / 2 + rng.uniform(-0.35, 0.35), j - side / 2 + rng.uniform(-0.35, 0.35)
        z = 0 if flat else 1.5 * (rng.random() < 0.3) + rng.uniform(0, 0.4)
        morning.append([x, y, z])
    reach = 1.1 / (side / 2)
    axis = [0, 0, 1] if flat or kind == "level" else [rng.gauss(0, 0.5), rng.gauss(0, 0.5), 1]
    M = turn(rng.choice([-1, 1]) * rng.uniform(0.3, 1) * reach, axis)
    shift = [rng.uniform(-0.4, 0.4) for _ in range(3)]
    if flat:
        shift[2] = 0
    noise = rng.choice([0.01, 0.03, 0.08])
    # a flat scan lies in a slanted plane, the same one for both scans
    lean = turn(rng.uniform(0.1, 1.2), [rng.gauss(0, 1), rng.gauss(0, 1), 0]) if flat else [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
    lies = rng.choice([0, 0.1, 0.25])
    evening = []
    for k in range(nn):
        p = morning[k % mm]
        if rng.random() < lies:
            p = [p[0] + rng.uniform(-1, 1), p[1] + rng.uniform(-1, 1), p[2] + (0 if flat else rng.uniform(1, 3))]
        p = [a + s for a, s in zip(times(M, p), shift)]
        p = [a + rng.gauss(0, noise) for a in p]
        evening.append([p[0], p[1], 0] if flat else p)
    rng.shuffle(evening)
    evening = [times(lean, p) for p in evening]
    morning = [times(lean, p) for p in morning]
    base = [rng.uniform(-500, 500) if kind == "away" else 0 for _ in range(3)]
    keep = max(6, min(nn, round(nn * rng.choice([1, 0.9, 0.7]))))
    out.append("%d %d %d %d" % (nn, mm, keep, rounds if full else rng.randint(1, rounds)))
    out += [" ".join("%.4f" % (a + b) for a, b in zip(p, base)) for p in evening + morning]
print("\n".join(out))
