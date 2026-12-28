import sys
import numpy as np


def cloth_line(x, y):
    return 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        y = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        slope, height = cloth_line(x, y)
        print("%.6f %.6f" % (slope, height))


main()
