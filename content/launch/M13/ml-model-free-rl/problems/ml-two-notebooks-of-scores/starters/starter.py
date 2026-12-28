import sys
import numpy as np


def best_rope(row):
    return int(np.argmax(row >= row.max() - 1e-9))


def twin_scores(S, A, log, alpha, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n = int(data[at]), int(data[at + 1]), int(data[at + 2])
        alpha, gamma = float(data[at + 3]), float(data[at + 4])
        at += 5
        log = np.array(data[at:at + 5 * n], dtype=np.int64).reshape(n, 5)
        at += 5 * n
        T0, T1, gap = twin_scores(S, A, log, alpha, gamma)
        for s in range(S):
            print(" ".join("%.6f" % x for x in [*T0[s], *T1[s], gap[s]]))


main()
