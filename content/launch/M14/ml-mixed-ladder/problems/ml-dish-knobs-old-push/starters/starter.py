import sys
import numpy as np


def set_knobs(flat, steep, shrink, stiff, start):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, flat, steep, shrink = int(data[at]), float(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        stiff = np.array(data[at:at + d], dtype=np.float64)
        at += d
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        a, b, promise, k = set_knobs(flat, steep, shrink, stiff, start)
        print("%.9f %.9f %d %d" % (a, b, promise, k))


main()
