import sys
import numpy as np


def tip_run(X, ratings, alpha, ridge, lag):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d, K, lag = (int(v) for v in data[at:at + 4])
        alpha, ridge = float(data[at + 4]), float(data[at + 5])
        at += 6
        both = np.array(data[at:at + T * (d + K)], dtype=np.float64).reshape(T, d + K)
        at += T * (d + K)
        picks, theta = tip_run(both[:, :d].copy(), both[:, d:].copy(), alpha, ridge, lag)
        print(" ".join(str(int(p) + 1) for p in picks))
        for row in theta:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
