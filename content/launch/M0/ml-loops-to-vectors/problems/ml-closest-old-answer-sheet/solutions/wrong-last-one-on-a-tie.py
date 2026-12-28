import sys
import numpy as np


def closest_sheet(new, old):
    new_part = (new ** 2).sum(axis=1)[:, np.newaxis]
    old_part = (old ** 2).sum(axis=1)
    table = new_part + old_part - 2 * (new @ old.T)
    table = np.maximum(table, 0)
    where = table.shape[1] - 1 - table[:, ::-1].argmin(axis=1)
    return where, np.sqrt(table[np.arange(len(new)), where])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        new = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        old = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        where, far = closest_sheet(new, old)
        for i in range(n):
            print("%d %.6f" % (where[i], far[i]))


main()
