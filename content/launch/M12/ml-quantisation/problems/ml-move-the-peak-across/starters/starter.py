import sys
import numpy as np


def move_peaks(a, w, E):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, E = int(data[at]), int(data[at + 1])
        at += 2
        a = data[at:at + n].copy()
        w = data[at + n:at + 2 * n].copy()
        at += 2 * n
        print("%.9f %.9f %d" % tuple(move_peaks(a, w, E)))


main()
