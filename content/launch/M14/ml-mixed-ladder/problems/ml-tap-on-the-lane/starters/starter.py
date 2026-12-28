import sys
import numpy as np


def tap_spot(b, w, a, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, c = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        b = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = np.array(data[at:at + n], dtype=np.float64)
        at += n
        x, cost = tap_spot(b, w, a, c)
        print("%.6f %.6f" % (x, cost))


main()
