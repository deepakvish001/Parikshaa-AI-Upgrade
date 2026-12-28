import sys
import numpy as np


def certify(X, y, lam, W):
    # TODO: your code here
    return np.zeros((len(W), 3))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        W = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        for row in certify(X, y, lam, W):
            print("%.9f %.9f %.9f" % tuple(row))


main()
