import sys
import numpy as np


def two_best_cuts(table, bins, g, h, lam, low):
    return (0.0, -1, -1), (0.0, -1, -1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, d, B, lam, low = (int(x) for x in data[at:at + 5])
        at += 5
        table = data[at:at + 3 * d * B].reshape(d, B, 3).copy()
        at += 3 * d * B
        rows = data[at:at + m * (d + 2)].reshape(m, d + 2)
        at += m * (d + 2)
        for cut in two_best_cuts(table, rows[:, 2:].copy(), rows[:, 0].copy(), rows[:, 1].copy(), lam, low):
            print("%.6f %d %d" % tuple(cut))


main()
