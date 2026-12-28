import sys
import numpy as np


def gap_log(X, y, lam, W):
    R = y - W @ X.T
    square = (R * R).sum(axis=1)
    cost = square / 2 + lam * np.abs(W).sum(axis=1)
    along = R @ y
    big = np.maximum((R @ X).max(axis=1), 0.0)
    top = along / np.where(square > 0, square, 1.0)
    end = np.where(big > 0, lam / np.where(big > 0, big, 1.0), np.inf)
    s = np.clip(top, -end, end)
    floor = s * along - s * s * square / 2
    best = np.maximum.accumulate(floor)
    return np.stack([cost, best, cost - best], axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        lam = float(data[at + 3])
        at += 4
        y = data[at:at + n]
        at += n
        X = data[at:at + n * d].reshape(n, d)
        at += n * d
        W = data[at:at + K * d].reshape(K, d)
        at += K * d
        for row in gap_log(X, y, lam, W):
            print("%.9f %.9f %.9f" % tuple(row))


main()
