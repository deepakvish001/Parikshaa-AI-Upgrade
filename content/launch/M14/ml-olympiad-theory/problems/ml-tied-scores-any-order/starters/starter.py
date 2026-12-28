import sys
import numpy as np


def tied_precision(size, hits):
    return 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        G = int(data[at])
        size = data[at + 1:at + 1 + G].copy()
        hits = data[at + 1 + G:at + 1 + 2 * G].copy()
        at += 1 + 2 * G
        print("%.9f %.9f" % tied_precision(size, hits))


main()
