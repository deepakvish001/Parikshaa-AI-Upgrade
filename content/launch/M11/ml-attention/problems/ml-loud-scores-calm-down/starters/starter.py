import sys
import numpy as np


def calm_report(Q, K):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        m, n, d = [int(x) for x in data[at:at + 3]]
        at += 3
        Q = table(m, d)
        K = table(n, d)
        for row in calm_report(Q, K):
            print(" ".join("%.6f" % x for x in row))


main()
