import sys
import numpy as np


def leftovers(x, y, slope, intercept):
    r = y - (slope * x + intercept)
    row = len(r) - 1 - int(np.argmax(np.abs(r)[::-1]))
    return (r * r).sum(), row, r[row]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, slope, intercept = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.int64)
        y = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        total, row, far = leftovers(x, y, slope, intercept)
        print("%.6f %d %.6f" % (total, row, far))


main()
