import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]


def ends(rows):
    # the longest and the shortest column after turning all of them to right angles
    cols = [[float(v) for v in c] for c in zip(*rows)]
    dot = lambda u, v: sum(x * y for x, y in zip(u, v))
    tiny = 1e-28 * sum(dot(c, c) for c in cols)
    for _ in range(30):
        moved = False
        for i in range(len(cols)):
            for j in range(i):
                u, v = cols[i], cols[j]
                a, b, g = dot(u, u), dot(v, v), dot(u, v)
                if min(a, b) <= tiny or abs(g) <= 1e-12 * math.sqrt(a * b):
                    continue
                moved = True
                z = (b - a) / (2 * g)
                k = (1 if z >= 0 else -1) / (abs(z) + math.sqrt(1 + z * z))
                c = 1 / math.sqrt(1 + k * k)
                s = c * k
                cols[i] = [c * x - s * y for x, y in zip(u, v)]
                cols[j] = [s * x + c * y for x, y in zip(u, v)]
        if not moved:
            break
    size = [math.sqrt(dot(c, c)) for c in cols]
    return max(size), min(size)


def table(p):
    if kind == "poor" and rng.random() < 0.6 and p > 1:
        rows = [[rng.randint(-5, 5) for _ in range(p)] for _ in range(p - 1)]
        a, b = rng.choice(rows), rng.choice(rows)
        rows.insert(rng.randint(0, p - 1), [x + 2 * y for x, y in zip(a, b)])
        return rows
    if kind == "tiny":
        return [["%.4f" % (rng.randint(-9, 9) / 1000 + (0.02 if i == j else 0)) for j in range(p)] for i in range(p)]
    if kind == "near":
        base = [[rng.randint(-9, 9) for _ in range(p)] for _ in range(p)]
        base[-1] = [x + rng.choice([-1, 0, 1]) / 100 for x in base[0]]
        return base
    top = 1000 if kind == "full" else rng.choice([2, 5, 60])
    return [[rng.randint(-top, top) for _ in range(p)] for _ in range(p)]


out = [str(t)]
for _ in range(t):
    fixed = kind == "full"
    p = n if fixed else rng.randint(1, n)
    w = q if fixed else rng.randint(1, q)
    while True:
        rows = table(p)
        hi, lo = ends([[float(v) for v in r] for r in rows])
        if lo <= 1e-13 * hi or hi < 1e5 * lo:
            break
    worst = hi / lo if lo > 1e-13 * hi else 1000.0
    ins, outs = [], []
    for _ in range(w):
        a = 10 ** rng.uniform(-6, 0)
        how = rng.random()
        if how < 0.05:
            a = 0
            b = rng.choice([0, 0.001])
        elif how < 0.1:
            b = 0
        elif how < 0.4:
            b = a * worst ** rng.uniform(-0.98, 0.98)
        else:
            b = a * worst ** rng.choice([-1, 1]) * (1 + rng.choice([-1, 1]) * rng.choice([0.004, 0.03, 0.3]))
        ins.append("%.9g" % a)
        outs.append("%.9g" % b)
    out.append("%d %d" % (p, w))
    out += [" ".join(map(str, r)) for r in rows]
    out += [" ".join(ins), " ".join(outs)]
print("\n".join(out))
