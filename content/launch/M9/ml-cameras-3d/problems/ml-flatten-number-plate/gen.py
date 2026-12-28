import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    nn = 4 if kind == "four" else n if kind == "full" else rng.randint(5, max(5, n))
    mm = m if kind == "full" else rng.randint(1, m)
    noise = 0 if kind == "four" else rng.choice([0.3, 1.5, 4])
    W, T = rng.uniform(200, 600), rng.uniform(80, 300)
    a = rng.uniform(-3, 3)
    s = rng.uniform(0.5, 2)
    # from the plate to the photo: turn, scale, slant and shift; its third row makes the far end small
    M = [[s * math.cos(a), -s * math.sin(a) + rng.uniform(-0.2, 0.2)], [s * math.sin(a), s * math.cos(a)]]
    g, h = rng.uniform(-0.6, 0.6) / W, rng.uniform(-0.3, 0.3) / T
    if kind == "steep":
        g = rng.choice([-1, 1]) * rng.uniform(0.6, 0.8) / W
    X, Y = rng.uniform(100, 1200), rng.uniform(100, 900)

    def photo(u, v):
        u, v = u - W / 2, v - T / 2
        c = 1 + g * u + h * v
        return (M[0][0] * u + M[0][1] * v) / c + X, (M[1][0] * u + M[1][1] * v) / c + Y

    spots = [(0, 0), (W, 0), (W, T), (0, T)]
    spots = [(u + rng.uniform(-0.1, 0.1) * W, v + rng.uniform(-0.1, 0.1) * T) for u, v in spots]
    spots += [(rng.uniform(0, W), rng.uniform(0, T)) for _ in range(nn - 4)]
    rng.shuffle(spots)
    out.append("%d %d" % (nn, mm))
    for u, v in spots:
        x, y = photo(u, v)
        out.append("%.2f %.2f %.2f %.2f" % (x + rng.gauss(0, noise), y + rng.gauss(0, noise), u, v))
    for _ in range(mm):
        while True:
            if rng.random() < (0.5 if kind == "steep" else 0.2):
                u, v = rng.uniform(-6, 7) * W, rng.uniform(-6, 7) * T
            else:
                u, v = rng.uniform(0, W), rng.uniform(0, T)
            c = 1 + g * (u - W / 2) + h * (v - T / 2)
            if 0.25 < abs(c) < 4:
                x, y = photo(u, v)
                if max(abs(x), abs(y)) < 5000:
                    break
        out.append("%.2f %.2f" % (x, y))
print("\n".join(out))
