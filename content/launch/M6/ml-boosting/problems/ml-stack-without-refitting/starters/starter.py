import sys
import numpy as np


def blend_advisers(X, y, village, lams, mu, new_X):
    # TODO: your code here
    B = len(lams)
    return np.zeros(B), np.full(B, 1.0 / B), np.zeros(len(new_X))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, K, B, q = (int(v) for v in data[at:at + 5])
        mu = float(data[at + 5])
        at += 6
        lams = data[at:at + B].copy()
        at += B
        table = data[at:at + n * (d + 2)].reshape(n, d + 2)
        at += n * (d + 2)
        new_X = data[at:at + q * d].reshape(q, d).copy()
        at += q * d
        got = blend_advisers(table[:, :d].copy(), table[:, d].copy(), table[:, d + 1].astype(np.int64), lams, mu, new_X)
        for row in got:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
