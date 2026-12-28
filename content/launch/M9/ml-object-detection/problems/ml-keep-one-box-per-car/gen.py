import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]


def iou(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    c = w * h if w > 0 and h > 0 else 0
    u = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - c
    return c / u if u else 0.0


def clean(rows, sigma, cut):
    s = [float(r[4]) for r in rows]
    hit = [0] * len(rows)
    for c in set(r[5] for r in rows):
        wait = [i for i in range(len(rows)) if rows[i][5] == c]
        while wait:
            p = max(wait, key=lambda i: (s[i], -i))
            if s[p] < cut - 1e-9:
                break
            if hit[p] and abs(s[p] - cut) < 1e-9:
                return False
            wait.remove(p)
            for i in wait:
                if abs(s[i] - s[p]) < 1e-9 and (hit[i] or hit[p]) and rows[i][:4] != rows[p][:4]:
                    return False
            for i in wait:
                o = iou(rows[i], rows[p])
                if o > 0:
                    s[i] *= math.exp(-o * o / sigma)
                    hit[i] = 1
    return True


def case(m):
    mode = kind if kind in ("hard", "soft") else rng.choice(["hard", "soft"])
    if kind.startswith("full"):
        mode = kind[4:]
    line = rng.choice([0.2, 0.25, 0.3, 0.5, 0.6, 0.75])
    sigma = rng.choice([0.1, 0.3, 0.5, 0.8, 1.5])
    cut = rng.choice([0.001, 0.05, 0.2, 0.35])
    rows = []
    for _ in range(m):
        if kind.startswith("full"):
            x, y = rng.randint(0, 1500), rng.randint(0, 1500)
            w, h = rng.randint(40, 400), rng.randint(40, 400)
            sc, lab = rng.randint(1, 10000) / 10000, 3
            line, sigma, cut = 0.7, 1.5, 0.001
        else:
            x, y = rng.randint(0, 6), rng.randint(0, 3)
            w, h = rng.randint(0 if rng.random() < 0.1 else 1, 6), rng.randint(1, 4)
            sc = rng.choice([0.9, 0.8, 0.5]) if kind == "tie" else rng.randint(1, 10000) / 10000
            lab = rng.randint(0, 1) if kind != "many" else rng.randint(0, 4)
        rows.append([x, y, x + w, y + h, sc, lab])
    if kind == "same" and rows:
        rows = [rows[0][:4] + r[4:] for r in rows]
    return mode, line, sigma, cut, rows


out = [str(t)]
for _ in range(t):
    m = n if kind.startswith("full") else rng.randint(0 if rng.random() < 0.1 else 1, n)
    for _ in range(200):
        mode, line, sigma, cut, rows = case(m)
        if m > 100 or mode == "hard" or clean(rows, sigma, cut):
            break
    out.append("%d %s %g %g %g" % (m, mode, line, sigma, cut))
    out += ["%d %d %d %d %.4f %d" % tuple(r) for r in rows]
print("\n".join(out))
