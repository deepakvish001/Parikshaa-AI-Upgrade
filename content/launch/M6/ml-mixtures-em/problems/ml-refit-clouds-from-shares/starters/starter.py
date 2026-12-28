import sys
import numpy as np


def refit_groups(x, shares, floor):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        shares = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        weights, means, covs = refit_groups(x, shares, floor)
        for w, mean, cov in zip(weights, means, covs):
            print("%.6f " % w + " ".join("%.6f" % v for v in mean))
            for row in cov:
                print(" ".join("%.6f" % v for v in row))


main()
