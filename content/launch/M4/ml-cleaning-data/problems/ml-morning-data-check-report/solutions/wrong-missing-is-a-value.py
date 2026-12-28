import sys
import numpy as np


def check_report(table, low, high, most):
    rows, c = table.shape
    gone = np.isnan(table)
    missing = gone.sum(axis=0)
    ordered = np.sort(table, axis=0)
    new = (ordered[1:] != ordered[:-1]) & ~np.isnan(ordered[1:])
    distinct = (missing < rows) + new.sum(axis=0) + ((missing > 0) & (missing < rows))
    outside = ((table < low) | (table > high)).sum(axis=0)
    verdict = np.select([missing == rows, distinct == 1, missing * 100 > most * rows, outside > 0], [4, 3, 2, 1], 0)
    filled = np.where(gone, 1e9, table)
    lined = filled[np.lexsort(filled.T)]
    repeated = int((lined[1:] == lined[:-1]).all(axis=1).sum())
    return np.stack([missing, distinct, outside, verdict], axis=1), repeated


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, copies, most = (int(x) for x in data[at:at + 4])
        at += 4
        values = np.array(data[at:at + (n + 2) * c], dtype=np.float64).reshape(n + 2, c)
        at += (n + 2) * c
        report, repeated = check_report(np.tile(values[2:], (copies, 1)), values[0], values[1], most)
        for row in np.asarray(report).tolist():
            print(" ".join(str(int(x)) for x in row))
        print(int(repeated))


main()
