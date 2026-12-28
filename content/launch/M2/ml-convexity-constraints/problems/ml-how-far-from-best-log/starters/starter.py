import sys
import numpy as np


def gap_log(X, y, lam, W):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        lam = float(data[at + 3])
        at += 4
        y = data[at:at + n]
        at += n
        X = data[at:at + n * d].reshape(n, d)
        at += n * d
        W = data[at:at + K * d].reshape(K, d)
        at += K * d
        for row in gap_log(X, y, lam, W):
            print("%.9f %.9f %.9f" % tuple(row))


main()
