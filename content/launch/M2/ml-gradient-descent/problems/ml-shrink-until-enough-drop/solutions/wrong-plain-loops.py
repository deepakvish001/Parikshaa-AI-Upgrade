import sys
from math import sqrt


def first_good_steps(X, y, W, s0, q, c, most):
    n, d = len(X), len(X[0])
    steps, losses = [], []
    for w in W:
        r = [sum(a * b for a, b in zip(row, w)) - t for row, t in zip(X, y)]
        z = [v / sqrt(1 + v * v) for v in r]
        g = [sum(X[i][j] * z[i] for i in range(n)) / n for j in range(d)]
        now = sum(sqrt(1 + v * v) - 1 for v in r) / n
        size = sum(v * v for v in g)
        best, after = 0.0, now
        if size > 0:
            move = [sum(a * b for a, b in zip(row, g)) for row in X]
            s = s0
            for _ in range(most + 1):
                new = sum(sqrt(1 + (a - s * b) ** 2) - 1 for a, b in zip(r, move)) / n
                if new <= now - c * s * size:
                    best, after = s, new
                    break
                s *= q
        steps.append(best)
        losses.append(after)
    return steps, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, p = (int(x) for x in data[at:at + 3])
        s0, q, c = (float(x) for x in data[at + 3:at + 6])
        most = int(data[at + 6])
        at += 7
        X, y = [], []
        for _ in range(n):
            row = [float(x) for x in data[at:at + d + 1]]
            X.append(row[:-1])
            y.append(row[-1])
            at += d + 1
        W = []
        for _ in range(p):
            W.append([float(x) for x in data[at:at + d]])
            at += d
        steps, losses = first_good_steps(X, y, W, s0, q, c, most)
        for s, f in zip(steps, losses):
            print("%.9f %.9f" % (s, f))


main()
