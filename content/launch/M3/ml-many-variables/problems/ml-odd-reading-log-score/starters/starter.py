import sys
import numpy as np


def log_scores(X, mean, cov):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = np.array(data[at:at + d], dtype=np.float64)
        at += d
        cov = np.array(data[at:at + d * d], dtype=np.float64).reshape(d, d)
        at += d * d
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % s for s in log_scores(X, mean, cov)))


main()
