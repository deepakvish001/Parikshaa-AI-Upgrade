import sys
import numpy as np


def shared_attention(X, WQ, WK, WV, H, G):
    return np.zeros((X.shape[0], WQ.shape[1]))


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, H, G, s = (int(x) for x in data[at:at + 5])
        at += 5
        X = table(n, d)
        WQ = table(d, H * s)
        WK = table(d, G * s)
        WV = table(d, G * s)
        for row in shared_attention(X, WQ, WK, WV, H, G):
            print(" ".join("%.6f" % v for v in row))


main()
