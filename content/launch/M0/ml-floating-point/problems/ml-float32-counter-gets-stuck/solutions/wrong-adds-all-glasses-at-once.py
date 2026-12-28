import sys
import numpy as np


def read_meter(start, step, k):
    first = np.float32(start)
    gap = float(np.spacing(first))
    glasses = np.full(k + 1, step, dtype=np.float32)
    glasses[0] = first
    reading = float(first + np.float32(k * step))
    return gap, reading, start + k * step - reading


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        start, step, k = float(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        gap, reading, missing = read_meter(start, step, k)
        print("%.12f %.12f %.12f" % (gap, reading, missing))


main()
