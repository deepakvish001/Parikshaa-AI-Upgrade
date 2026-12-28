import sys
import numpy as np


def contrast_by_readings(X, Q, f):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m, D = (int(x) for x in data[at:at + 3])
        f = float(data[at + 3])
        at += 4
        X = data[at:at + n * D].reshape(n, D).copy()
        at += n * D
        Q = data[at:at + m * D].reshape(m, D).copy()
        at += m * D
        contrast, side = contrast_by_readings(X, Q, f)
        for a, b in zip(contrast, side):
            print("%.6f %.6f" % (a, b))


main()
