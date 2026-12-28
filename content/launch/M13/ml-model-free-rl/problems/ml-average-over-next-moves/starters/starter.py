import sys
import numpy as np


def learn_cards(allowed, log, alpha, gamma, eps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, C, n = (int(x) for x in data[at:at + 3])
        alpha, gamma, eps = (float(x) for x in data[at + 3:at + 6])
        at += 6
        allowed = np.array(data[at:at + R * C], dtype=np.int64).reshape(R, C)
        at += R * C
        log = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(n, 4)
        at += 4 * n
        Q, chances = learn_cards(allowed, log, alpha, gamma, eps)
        for row in np.concatenate((Q, chances)):
            print(" ".join("%.6f" % x for x in row))


main()
