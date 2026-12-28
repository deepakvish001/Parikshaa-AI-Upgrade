import sys
import numpy as np


def predict_yield(X, y, X_new):
    return np.zeros(len(X_new))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        _, n, m, p = (int(v) for v in data[at:at + 4])
        at += 4
        old = np.array(data[at:at + n * (p + 1)], dtype=np.float64).reshape(n, p + 1)
        at += n * (p + 1)
        new = np.array(data[at:at + m * p], dtype=np.float64).reshape(m, p)
        at += m * p
        said = predict_yield(old[:, :p], old[:, p], new)
        print(" ".join("%.3f" % v for v in said))


main()
