import sys
import numpy as np


def schedule(t, b0, b1):
    pass


def times(M, b0, b1, t_end, rho):
    return np.zeros(M + 1)


def data_prediction(X, alpha, sigma, C, w, s):
    pass


def sample(X, C, w, s, M, b0, b1, t_end, rho):
    return np.zeros(M + 1), np.zeros(M + 1), X


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, K, d, M = (int(x) for x in data[at:at + 4])
        b0, b1, t_end, rho, s = (float(x) for x in data[at + 4:at + 9])
        at += 9
        table = np.array(data[at:at + K * (d + 1)], dtype=np.float64).reshape(K, d + 1)
        at += K * (d + 1)
        X = np.array(data[at:at + B * d], dtype=np.float64).reshape(B, d)
        at += B * d
        clock, means, final = sample(X, table[:, 1:], table[:, 0], s, M, b0, b1, t_end, rho)
        for row in (clock, means, final[0], final[-1]):
            print(" ".join("%.8f" % x for x in row))


main()
