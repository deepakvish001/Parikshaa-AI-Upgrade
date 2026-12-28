import sys
import numpy as np


def reading_slopes(y, h):
    pass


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
