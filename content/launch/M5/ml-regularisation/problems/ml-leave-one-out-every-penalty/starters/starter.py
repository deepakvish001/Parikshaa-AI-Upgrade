import sys
import numpy as np


def leave_one_out(X, y, lams):
    # TODO: your code here
    return np.zeros((len(lams), 2))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, L = (int(v) for v in data[at:at + 3])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lams = np.array(data[at:at + L], dtype=np.float64)
        at += L
        for mean, worst in leave_one_out(X, y, lams):
            print("%.9f %.9f" % (mean, worst))


main()
