import sys
import numpy as np


def sort_mangoes(X, kind, K, steps, rate, X_new):
    m = len(X_new)
    return np.zeros(m, dtype=int), np.zeros(m)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m, steps = map(int, data[at:at + 5])
        rate = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        kinds, best = sort_mangoes(table[:, :d], table[:, d].astype(np.int64), K, steps, rate, X_new)
        for k, s in zip(kinds, best):
            print("%d %.9f" % (k, s))


main()
