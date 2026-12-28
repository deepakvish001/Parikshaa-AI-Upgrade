import sys
import numpy as np


def fix_dates(day, month, year, pivot):
    # TODO: your code here
    return np.zeros(len(day), dtype=np.int64), np.zeros(len(day), dtype=bool)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, copies, pivot = (int(x) for x in data[at:at + 3])
        at += 3
        rows = data[at:at + 3 * n].reshape(n, 3)
        at += 3 * n
        day, month, year = (np.tile(rows[:, j], copies) for j in range(3))
        days, swapped = fix_dates(day, month, year, pivot)
        days, swapped = np.asarray(days), np.asarray(swapped)
        print(" ".join(map(str, days[:n].tolist())))
        print(int(swapped.sum()), int((days == -1).sum()), int(days.sum()))


main()
