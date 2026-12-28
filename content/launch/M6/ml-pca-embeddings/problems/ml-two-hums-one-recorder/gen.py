import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def hum(kind):
    if kind == "flat":
        return rng.uniform(-1.7, 1.7)
    if kind == "spiky":
        return rng.expovariate(1.4) * rng.choice([-1, 1])
    if kind == "two":
        return rng.choice([-1, 1]) + rng.uniform(-0.1, 0.1)
    return rng.gauss(0, 1)


for _ in range(t):
    size = n if t <= 4 or kind == "far" else rng.randint(4, n)
    angles = m if t <= 4 else rng.randint(1, m)
    while True:
        k1 = kind if kind in ("flat", "spiky", "two") else rng.choice(["flat", "spiky", "two"])
        k2 = kind if kind in ("flat", "spiky", "two") else rng.choice(["flat", "spiky", "two", "bell"])
        a, b, c, d = [rng.uniform(-3, 3) for _ in range(4)]
        if abs(a * d - b * c) < 1:
            continue
        shift = 9000 if kind == "far" else rng.choice([0, 5, 50])
        rows = []
        for _ in range(size):
            p, q = hum(k1), hum(k2)
            rows.append((round(a * p + b * q + shift, 3), round(c * p + d * q - shift, 3)))
        ma, mb = sum(r[0] for r in rows) / size, sum(r[1] for r in rows) / size
        p = sum((r[0] - ma) ** 2 for r in rows)
        q = sum((r[0] - ma) * (r[1] - mb) for r in rows)
        r = sum((r[1] - mb) ** 2 for r in rows)
        if p > 0.1 and r > 0.1 and q * q <= 0.99 * p * r:
            break
    out.append("%d %d" % (size, angles))
    out += ["%.3f %.3f" % row for row in rows]
print("\n".join(out))
