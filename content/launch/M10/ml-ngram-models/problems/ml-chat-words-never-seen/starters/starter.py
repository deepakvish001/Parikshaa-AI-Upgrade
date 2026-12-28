import sys
import numpy as np


def unknown_scores(train, test, W, cuts):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        W, N, M, q = (int(x) for x in data[at:at + 4])
        at += 4
        train = data[at:at + N]
        at += N
        test = data[at:at + M]
        at += M
        cuts = data[at:at + q]
        at += q
        plain, fair = unknown_scores(train, test, W, cuts)
        print(" ".join("%.6f" % x for x in plain))
        print(" ".join("%.6f" % x for x in fair))


main()
