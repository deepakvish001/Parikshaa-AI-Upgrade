import sys
import numpy as np


def rehearse(S, A, steps, picks, alpha, gamma, kappa):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n, K = [int(x) for x in data[at:at + 4]]
        alpha, gamma, kappa = [float(x) for x in data[at + 4:at + 7]]
        at += 7
        steps = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(n, 4)
        at += 4 * n
        picks = np.array(data[at:at + n * K], dtype=np.float64).reshape(n, K)
        at += n * K
        Q = rehearse(S, A, steps, picks, alpha, gamma, kappa)
        for row in Q:
            print(" ".join("%.6f" % x for x in row))


main()
