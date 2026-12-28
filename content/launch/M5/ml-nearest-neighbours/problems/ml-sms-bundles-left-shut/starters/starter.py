import sys
import numpy as np


def open_few_bundles(X, bundle, C, R, Q):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, B = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        balls = data[at:at + B * (d + 1)].reshape(B, d + 1)
        at += B * (d + 1)
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        index, dist, paid = open_few_bundles(rows[:, :d].copy(), rows[:, d].copy(), balls[:, :d].copy(), balls[:, d].copy(), Q)
        for i, v, p in zip(index, dist, paid):
            print("%d %.6f %d" % (i, v, p))


main()
