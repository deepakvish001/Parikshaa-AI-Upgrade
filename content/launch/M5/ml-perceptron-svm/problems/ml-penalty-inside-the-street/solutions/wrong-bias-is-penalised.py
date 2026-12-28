import sys
import numpy as np


def street_penalty(X, y, W, B, lam, corner):
    n = len(X)
    margin = y[:, None] * (X @ W.T + B)
    J = lam / 2 * (W * W).sum(axis=1) + np.maximum(0.0, 1.0 - margin).sum(axis=0) / n
    share = np.where(margin < 1, 1.0, np.where(margin == 1, corner, 0.0))
    push = share * y[:, None]
    return J, lam * W - push.T @ X / n, lam * B - push.sum(axis=0) / n


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        lam, corner = float(data[at + 3]), float(data[at + 4])
        at += 5
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        borders = data[at:at + m * (d + 1)].reshape(m, d + 1)
        at += m * (d + 1)
        J, gw, gb = street_penalty(table[:, :d].copy(), table[:, d].copy(), borders[:, 1:].copy(), borders[:, 0].copy(), lam, corner)
        for k in range(m):
            print(" ".join("%.9f" % (v + 0.0) for v in [J[k], gb[k], *gw[k]]))


main()
