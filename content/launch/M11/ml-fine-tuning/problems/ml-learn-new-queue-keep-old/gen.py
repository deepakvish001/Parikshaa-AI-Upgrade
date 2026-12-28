import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, d, m, n, s, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def loss(w, x, y):
    return float(np.mean((x @ w - y) ** 2) / 2)


for _ in range(t):
    full = kind in ("full", "bend")
    dd, mm, nn, ss = [v if full else rng.randint(1, v) for v in (d, m, n, s)]
    truth = [rng.uniform(-8, 8) for _ in range(dd)]
    other = [rng.uniform(-8, 8) for _ in range(dd)]
    heavy = [rng.choice([0, 1, 5]) for _ in range(dd)]

    def ticket(goal, wide):
        x = [rng.randint(-h, h) for h in wide]
        y = sum(a * b for a, b in zip(x, goal)) + rng.gauss(0, 2)
        return x + [max(-100, min(100, round(y)))]

    old = [ticket(truth, [max(1, h) for h in heavy]) for _ in range(mm)]
    for j in range(dd):
        if all(row[j] == 0 for row in old):
            old[rng.randrange(mm)][j] = rng.choice([-1, 1])
    if kind == "bend":
        for row in old:
            for j in range(1, dd):
                if rng.random() < 0.8:
                    row[j] = row[0]
        for j in range(dd):
            if all(row[j] == 0 for row in old):
                old[rng.randrange(mm)][j] = 1
    new = [ticket(other, [5] * dd) for _ in range(nn)]
    shift = 3 if kind in ("bend", "off") else 0.2
    w0 = [max(-10, min(10, round(a + rng.gauss(0, shift), 2))) for a in truth]
    chosen = set()
    while len(chosen) < ss:
        chosen.add("%.2f" % max(0.01, min(1000, 10 ** rng.uniform(-2, 3))))
    strengths = sorted(chosen)
    rng.shuffle(strengths)
    xo, yo = np.array([r[:-1] for r in old], float), np.array([r[-1] for r in old], float)
    xn, yn = np.array([r[:-1] for r in new], float), np.array([r[-1] for r in new], float)
    use = np.mean(xo ** 2, axis=0)
    w = np.array(w0)
    start = loss(w, xo, yo)
    rises = []
    for text in strengths:
        lam = float(text)
        rises.append(loss(np.linalg.solve(xn.T @ xn / nn + lam * np.diag(use), xn.T @ yn / nn + lam * use * w), xo, yo) - start)
    line_up = sorted(rises)
    room = None
    for _ in range(30):
        k = rng.randint(0, len(line_up))
        a = line_up[k - 1] if k else -1.0
        b = line_up[k] if k < len(line_up) else line_up[-1] + 5
        v = float("%.4f" % (max(a, 0) + (b - max(a, 0)) * rng.uniform(0.2, 0.8)))
        if 0 <= v <= 100000 and all(abs(r - v) > 0.000002 for r in rises):
            room = v
            break
    if room is None:
        room = round(max(0, line_up[-1]) + 1, 4)
    out.append("%d %d %d %d %.4f" % (dd, mm, nn, ss, room))
    out.append(" ".join("%.2f" % v for v in w0))
    out += [" ".join(map(str, r)) for r in old + new]
    out.append(" ".join(strengths))
print("\n".join(out))
