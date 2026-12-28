import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import hashlib

seed, t, n, u, d, later, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]


def truth(tag, case, i):
    return hashlib.sha256(("neem-ki-chhaon:%d:%d:%d" % (tag, case, i)).encode()).digest()[0] & 1


def alone(values, answer):
    pairs = sorted(zip(values, answer))
    ones, best, seen = sum(answer), 0, 0
    for i, (v, a) in enumerate(pairs):
        seen += a
        if i + 1 == len(pairs) or pairs[i + 1][0] != v:
            right = (i + 1 - seen) + (ones - seen)
            best = max(best, right, len(pairs) - right)
    return best / len(pairs)


out = ["%d %d" % (t, seed)]
for case in range(t):
    y = [i % 2 for i in range(n)]
    rng.shuffle(y)
    hidden = [truth(seed, case, i) for i in range(u)]
    cols = []
    for j in range(d):
        size = 10.0 ** rng.randint(-1, 4)
        base = size * rng.uniform(-3, 3)
        side = rng.choice([-1, 1])
        if kind == "falling" and j < later:
            side = -1
        while True:
            if j < later:
                pull = 3.0
            elif kind == "flat" and j == d - 1:
                pull = None
            else:
                pull = rng.uniform(0.5, 0.7)
            if pull is None:
                a, b = [base] * n, [base] * u
            else:
                draw = lambda v: base + size * (side * pull * (2 * v - 1) + rng.gauss(0, 1))
                a = [draw(v) for v in y]
                if j >= later:
                    b = [draw(v) for v in hidden]
                elif kind == "empty" or (kind != "left" and rng.random() < 0.4):
                    b = [0.0] * u
                else:
                    b = [draw(rng.randint(0, 1)) for _ in range(u)]
            a = [float("%.4g" % v) for v in a]
            b = [float("%.4g" % v) for v in b]
            if pull is None or (alone(a, y) >= 0.95 if j < later else alone(a, y) <= 0.85):
                break
        cols.append((a, b))
    rng.shuffle(cols)
    out.append("%d %d %d" % (n, u, d))
    out += [" ".join("%g" % c[0][i] for c in cols) for i in range(n)]
    out.append(" ".join(map(str, y)))
    out += [" ".join("%g" % c[1][i] for c in cols) for i in range(u)]
print("\n".join(out))
