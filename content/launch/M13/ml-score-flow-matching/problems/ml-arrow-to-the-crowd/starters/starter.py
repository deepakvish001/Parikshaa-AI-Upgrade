import sys
import numpy as np


def crowd_arrows(X, mu, cov):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        block = np.array(data[at:at + (1 + d + n) * d], dtype=np.float64).reshape(1 + d + n, d)
        at += (1 + d + n) * d
        logp, arrows = crowd_arrows(block[1 + d:], block[0], block[1:1 + d])
        for lp, a in zip(logp, arrows):
            print("%.6f " % lp + " ".join("%.6f" % v for v in np.round(a, 6) + 0.0))


main()
