import sys
import numpy as np


def rent_line(size, rent):
    dx = size - size.mean()
    dy = rent - rent.mean()
    low = (dx * dx).sum()
    if low == 0:
        return 0.0, rent.mean()
    a, b = size.argmin(), size.argmax()
    slope = (rent[b] - rent[a]) / (size[b] - size[a])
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
