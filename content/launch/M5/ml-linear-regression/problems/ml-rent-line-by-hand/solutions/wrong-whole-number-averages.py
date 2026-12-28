import sys
import numpy as np


def rent_line(size, rent):
    dx = size - size.sum() // len(size)
    dy = rent - rent.sum() // len(rent)
    low = (dx * dx).sum()
    if low == 0:
        return 0.0, rent.mean()
    slope = (dx * dy).sum() / low
    return slope, rent.mean() - slope * size.mean()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        size = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        rent = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int64)
        at += 1 + 2 * n
        slope, intercept = rent_line(size, rent)
        print("%.9f %.9f" % (slope, intercept))


main()
