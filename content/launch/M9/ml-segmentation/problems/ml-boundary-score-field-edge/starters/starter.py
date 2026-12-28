import sys
import numpy as np


def edge_scores(truth, guess, ds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, Q = [int(x) for x in data[at:at + 3]]
        at += 3
        ds = np.array(data[at:at + Q], dtype=np.float64)
        at += Q
        truth = np.array([list(row) for row in data[at:at + H]], dtype=np.int64)
        guess = np.array([list(row) for row in data[at + H:at + 2 * H]], dtype=np.int64)
        at += 2 * H
        result = edge_scores(truth, guess, ds)
        for row in np.asarray(result).tolist():
            print("%.6f %.6f %.6f" % tuple(row))


main()
