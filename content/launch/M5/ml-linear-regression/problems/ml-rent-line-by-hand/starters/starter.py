import sys
import numpy as np


def rent_line(size, rent):
    # TODO: your code here
    return 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        size = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        rent = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int64)
        at += 1 + 2 * n
        slope, intercept = rent_line(size, rent)
        print("%.6f %.6f" % (slope, intercept))


main()
