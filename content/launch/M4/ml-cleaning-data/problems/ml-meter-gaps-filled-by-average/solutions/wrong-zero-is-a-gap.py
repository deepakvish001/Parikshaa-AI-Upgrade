import sys
import numpy as np


def fill_gaps(readings):
    gap = np.isnan(readings) | (readings == 0)
    filled = readings.copy()
    if gap.all():
        filled[:] = 0.0
    else:
        filled[gap] = readings[~gap].mean()
    return filled


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        readings = np.array(data[at:at + n], dtype=np.float64)
        at += n
        filled = fill_gaps(readings)
        print(int(np.isnan(readings).sum()))
        print(" ".join("%.6f" % x for x in filled))


main()
