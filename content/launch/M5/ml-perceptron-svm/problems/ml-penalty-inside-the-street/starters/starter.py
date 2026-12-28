import sys
import numpy as np


def street_penalty(X, y, W, B, lam, corner):
    # TODO: return the costs, the slopes for W and the slopes for B
    return np.zeros(len(W)), np.zeros(W.shape), np.zeros(len(W))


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
