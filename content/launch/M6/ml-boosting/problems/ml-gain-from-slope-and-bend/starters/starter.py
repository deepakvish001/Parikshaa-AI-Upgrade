import sys
import numpy as np


def best_cut(X, g, h, lam, gamma, min_h):
    return 0.0, -1, 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, gamma, min_h = (float(x) for x in data[at + 2:at + 5])
        at += 5
        g = np.array(data[at:at + n], dtype=np.float64)
        h = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        at += 2 * n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print("%.6f %d %.6f %.6f %.6f" % best_cut(X, g, h, lam, gamma, min_h))


main()
