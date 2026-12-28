import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def strengths(rows):
    # without the means, turn the columns to right angles and give their lengths, largest first
    p, q = len(rows), len(rows[0])
    a = [sum(r) / q for r in rows]
    b = [sum(r[j] for r in rows) / p for j in range(q)]
    g = sum(a) / p
    cols = [[rows[i][j] - a[i] - b[j] + g for i in range(p)] for j in range(q)]
    dot = lambda u, v: sum(x * y for x, y in zip(u, v))
    tiny = 1e-26 * (1 + sum(dot(c, c) for c in cols))
    for _ in range(40):
        moved = False
        for i in range(q):
            for j in range(i):
                u, v = cols[i], cols[j]
                x, y, z = dot(u, u), dot(v, v), dot(u, v)
                if min(x, y) <= tiny or abs(z) <= 1e-12 * math.sqrt(x * y):
                    continue
                moved = True
                w = (y - x) / (2 * z)
                k = (1 if w >= 0 else -1) / (abs(w) + math.sqrt(1 + w * w))
                c = 1 / math.sqrt(1 + k * k)
                s = c * k
                cols[i] = [c * e - s * f for e, f in zip(u, v)]
                cols[j] = [s * e + c * f for e, f in zip(u, v)]
        if not moved:
            break
    return sorted((math.sqrt(dot(c, c)) for c in cols), reverse=True) + [0.0]


out = [str(t)]
for _ in range(t):
    if kind in ("full", "long"):
        p, q, layers = m, n, 6
        # the layers fade by 0.55 each time, under a fine grain
        a = [rng.uniform(-12, 12) for _ in range(p)]
        b = [rng.uniform(-12, 12) for _ in range(q)]
        us = [[rng.choice([-1, 1]) * 22 * 0.55 ** l for _ in range(p)] for l in range(layers)]
        vs = [[rng.choice([-1, 1]) for _ in range(q)] for l in range(layers)]
        rows = [[round(a[i] + b[j] + sum(u[i] * v[j] for u, v in zip(us, vs)) + rng.uniform(-0.3, 0.3), 1) for j in range(q)] for i in range(p)]
        k = rng.randint(2, 4)
    else:
        while True:
            p, q = rng.randint(1, m), rng.randint(1, n)
            top = rng.choice([2, 5, 60])
            if kind == "add":
                a, b = [rng.randint(-30, 30) for _ in range(p)], [rng.randint(-30, 30) for _ in range(q)]
                rows = [[x + y for y in b] for x in a]
                if rng.random() < 0.7:
                    u, v = [rng.randint(-3, 3) for _ in range(p)], [rng.randint(-9, 9) for _ in range(q)]
                    rows = [[w + u[i] * v[j] for j, w in enumerate(r)] for i, r in enumerate(rows)]
            elif kind == "shift":
                a = [rng.randint(-80, 80) for _ in range(p)]
                rows = [[x + rng.randint(-9, 9) for _ in range(q)] for x in a]
            else:
                rows = [[rng.randint(-top, top) for _ in range(q)] for _ in range(p)]
            k = rng.randint(0, min(p, q)) if rng.random() < 0.6 else min(1, p, q)
            s = strengths(rows)
            if k == 0 or s[k] < 1e-9 or s[k - 1] > 1.05 * s[k]:
                break
    out.append("%d %d %d" % (p, q, k))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
