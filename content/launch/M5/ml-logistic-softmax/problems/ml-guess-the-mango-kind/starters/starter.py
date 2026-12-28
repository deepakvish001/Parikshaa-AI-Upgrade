import sys
import numpy as np


def guess_kinds(X, kind, K, X_new):
    return np.ones(len(X_new), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m = map(int, data[at:at + 4])
        at += 4
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        answer = guess_kinds(table[:, :d], table[:, d].astype(np.int64), K, X_new)
        print(" ".join("%d" % k for k in np.asarray(answer).ravel()))


main()
