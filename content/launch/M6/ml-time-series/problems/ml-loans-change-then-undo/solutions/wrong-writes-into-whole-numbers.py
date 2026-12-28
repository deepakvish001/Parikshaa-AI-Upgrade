import sys
import numpy as np


def change_and_back(loans, season, coming):
    y = loans.astype(np.float64)
    gap = y[season:] - y[:-season]
    changes = gap[1:] - gap[:-1]
    next_gap = gap[-1] + np.cumsum(coming)
    n = len(y)
    longer = np.concatenate((loans, np.zeros(len(coming), dtype=loans.dtype)))
    for i in range(len(coming)):
        longer[n + i] = longer[n + i - season] + next_gap[i]
    return changes, longer[n:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, season, h = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        loans = np.array(data[at:at + n], dtype=np.int64)
        at += n
        coming = np.array(data[at:at + h], dtype=np.float64)
        at += h
        changes, ahead = change_and_back(loans, season, coming)
        print(" ".join([str(len(changes))] + ["%.6f" % v for v in changes]))
        print(" ".join("%.6f" % v for v in ahead))


main()
