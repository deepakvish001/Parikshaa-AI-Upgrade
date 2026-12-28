import sys
import numpy as np


def reading_slopes(y, h):
    out = np.empty(len(y))
    out[1:-1] = (y[2:] - y[:-2]) / (2 * h)
    out[0] = (-3 * y[0] + 4 * y[1] - y[2]) / (2 * h)
    out[-1] = (-3 * y[-1] + 4 * y[-2] - y[-3]) / (2 * h)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, h = int(data[at]), float(data[at + 1])
        at += 2
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.6f" % v for v in reading_slopes(y, h)))


main()
