import sys
import numpy as np


def check_boxes(X, y, X_new):
    # return m predictions, each 0 or 1
    return np.zeros(len(X_new), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        said = check_boxes(rows[:, :d], rows[:, d], X_new)
        print(" ".join(str(int(v)) for v in said))


main()
