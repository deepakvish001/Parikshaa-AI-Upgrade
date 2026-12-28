import sys
import numpy as np


def read_runs(curves, patience, gain):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, r, patience, gain = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        curves = np.array(data[at:at + k * r], dtype=np.float64).reshape(k, r)
        at += k * r
        for row in zip(*read_runs(curves, patience, gain)):
            print("%d %d %d %.9f" % row)


main()
