import sys
import numpy as np


def inverse_fourth_root(M):
    pass


def direction(grads, eps):
    pass


def train(A, Y, eta, eps, T):
    return [], 0.0, np.zeros((A.shape[1], Y.shape[1]))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, m, n, T = (int(x) for x in data[at:at + 4])
        eta, eps = float(data[at + 4]), float(data[at + 5])
        at += 6
        A = np.array(data[at:at + N * m], dtype=np.float64).reshape(N, m)
        at += N * m
        Y = np.array(data[at:at + N * n], dtype=np.float64).reshape(N, n)
        at += N * n
        report, final, W = train(A, Y, eta, eps, T)
        for loss, size in report:
            print("%.8f %.8f" % (loss, size))
        print("%.8f" % final)
        print(" ".join("%.8f" % w for w in W[0]))
        print(" ".join("%.8f" % w for w in W[-1]))


main()
