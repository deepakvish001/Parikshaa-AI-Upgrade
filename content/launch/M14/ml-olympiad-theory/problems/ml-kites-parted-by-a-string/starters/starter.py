import sys
import math

import numpy as np


def count_partings(n, d, g, q):
    return 0.0, 0.0, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, g = (int(x) for x in data[at:at + 3])
        q = float(data[at + 3])
        at += 4
        print("%.9f %.9f %d" % count_partings(n, d, g, q))


main()
