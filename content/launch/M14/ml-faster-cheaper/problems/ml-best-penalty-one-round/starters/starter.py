import sys
import numpy as np


def outside_errors(X, y, lams):
    return lams[0], np.zeros(len(lams))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        lams = data[at:at + m]
        at += m
        best, errors = outside_errors(table[:, :p], table[:, p], lams)
        print("%.6f" % best)
        print(" ".join("%.6f" % e for e in errors))


main()
