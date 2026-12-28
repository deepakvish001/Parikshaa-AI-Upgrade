import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def runs_well(ts, hs, r, k, c, steps):
    for _ in range(steps):
        M = [[0.0] * 3 for _ in range(3)]
        v = [0.0] * 3
        for x, h in zip(ts, hs):
            u = max(0.0, r - k * x)
            row = (2 * u, -2 * x * u, 1.0)
            miss = h - c - u * u
            for a in range(3):
                v[a] += row[a] * miss
                for b in range(a, 3):
                    M[a][b] += row[a] * row[b]
        if min(M[0][0], M[1][1]) <= 0:
            return False
        z = [M[a][a] ** 0.5 for a in range(3)]
        p, q, w = M[0][1] / z[0] / z[1], M[0][2] / z[0] / z[2], M[1][2] / z[1] / z[2]
        D = 1 + 2 * p * q * w - p * p - q * q - w * w
        if D < 0.002:
            return False
        y = [v[a] / z[a] for a in range(3)]
        r += (y[0] * (1 - w * w) + y[1] * (q * w - p) + y[2] * (p * w - q)) / D / z[0]
        k += (y[0] * (q * w - p) + y[1] * (1 - q * q) + y[2] * (p * q - w)) / D / z[1]
        c += (y[0] * (p * w - q) + y[1] * (p * q - w) + y[2] * (1 - p * p)) / D / z[2]
        if not (0.05 < r < 100 and 0.0005 < k < 100 and abs(c) < 500):
            return False
    return True


out = [str(t)]
for _ in range(t):
    how = rng.choice(["dry", "wet", "noisy"]) if kind in ("mix", "full") else kind
    while True:
        m = n if kind == "full" else rng.randint(min(5, n), n)
        r, dry, c = rng.uniform(2, 9), rng.choice([rng.uniform(4, 15), rng.uniform(40, 120)]), rng.uniform(-3, 3)
        end = dry * (0.9 if how == "wet" else 1.6)
        noise = r * r * (0.2 if how == "noisy" else 0.02)
        ts = [round(rng.uniform(0, end), 1) for _ in range(m)]
        hs = [round(c + max(0.0, r - r / dry * x) ** 2 + rng.gauss(0, noise), 2) for x in ts]
        a = [round(r * rng.uniform(0.7, 1.4), 2), round(r / dry * rng.uniform(0.7, 1.4), 3), round(rng.uniform(-2, 2), 1)]
        steps = rng.choice([1, 2, 3, 6]) if kind != "full" else 20
        few = 400
        if runs_well(ts[:few], hs[:few], a[0], a[1], a[2], steps if m <= few else 6):
            break
    out += ["%d %d %s %s %s" % (m, steps, a[0], a[1], a[2]), " ".join("%g" % v for v in ts), " ".join("%g" % v for v in hs)]
print("\n".join(out))
