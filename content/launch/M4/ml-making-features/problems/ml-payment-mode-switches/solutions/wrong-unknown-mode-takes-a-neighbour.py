import sys
import numpy as np


def switch_rows(old_modes, modes, order, sizes):
    known = np.unique(old_modes)
    spot = np.minimum(np.searchsorted(known, modes), len(known) - 1)
    switches = np.eye(len(known), dtype=np.int64)[spot]
    same = sizes[:, None] == order[None, :]
    place = np.where(same.any(axis=1), same.argmax(axis=1), -1)
    return np.column_stack((switches, place))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size in (m, n, r, n):
            parts.append(np.array(data[at:at + size]))
            at += size
        for row in switch_rows(*parts):
            print(" ".join("%d" % v for v in row))


main()
