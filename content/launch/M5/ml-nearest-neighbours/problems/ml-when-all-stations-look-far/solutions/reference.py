import sys
import numpy as np


def contrast_by_readings(X, Q, f):
    D = X.shape[1]
    sq = (Q[:, None, :] - X[None, :, :]) ** 2
    np.cumsum(sq, axis=2, out=sq)
    low = np.sqrt(sq.min(axis=1))
    high = np.sqrt(sq.max(axis=1))
    counts = low > 0
    each = np.where(counts, (high - low) / np.where(counts, low, 1.0), 0.0)
    used = counts.sum(axis=0)
    contrast = np.where(used > 0, each.sum(axis=0) / np.maximum(used, 1), -1.0)
    side = f ** (1.0 / np.arange(1, D + 1))
    return contrast, side


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m, D = (int(x) for x in data[at:at + 3])
        f = float(data[at + 3])
        at += 4
        X = data[at:at + n * D].reshape(n, D).copy()
        at += n * D
        Q = data[at:at + m * D].reshape(m, D).copy()
        at += m * D
        contrast, side = contrast_by_readings(X, Q, f)
        for a, b in zip(contrast, side):
            print("%.6f %.6f" % (a, b))


main()
