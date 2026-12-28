import sys
import math
import numpy as np


def bend(name, z, a):
    # return values, slopes
    return np.zeros(len(z)), np.zeros(len(z))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, a, n = data[at], float(data[at + 1]), int(data[at + 2])
        at += 3
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        values, slopes = bend(name, z, a)
        print(" ".join("%.6f" % v for v in values))
        print(" ".join("%.6f" % v for v in slopes))


main()
