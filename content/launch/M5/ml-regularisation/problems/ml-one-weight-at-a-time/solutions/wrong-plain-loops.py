import sys
import numpy as np


def tune_weights(X, y, lam, start, sweeps):
    n, d = X.shape
    columns = X.T.tolist()
    size = [sum(v * v for v in c) / n for c in columns]
    w = start.tolist()
    e = [t - sum(a * b for a, b in zip(row, w)) for t, row in zip(y.tolist(), X.tolist())]
    costs = []
    for _ in range(sweeps):
        for j in range(d):
            column, old, new = columns[j], w[j], 0.0
            if size[j] > 0:
                p = sum(a * b for a, b in zip(column, e)) / n + size[j] * old
                if p > lam:
                    new = (p - lam) / size[j]
                elif p < -lam:
                    new = (p + lam) / size[j]
            change = old - new
            e = [a + change * b for a, b in zip(e, column)]
            w[j] = new
        costs.append(sum(v * v for v in e) / (2 * n) + lam * sum(abs(v) for v in w))
    return w, costs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam, sweeps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        w, costs = tune_weights(X, y, lam, start, sweeps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join("%.9f" % v for v in costs))


main()
