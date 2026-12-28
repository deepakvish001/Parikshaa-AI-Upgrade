import sys
import numpy as np
from math import exp, lgamma, log


def clips_needed(p, q, alpha, want, cap):
    return -1, 0.0


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, alpha, want, cap = data[1 + 5 * i:6 + 5 * i]
        print("%d %.8f" % clips_needed(float(p), float(q), float(alpha), float(want), int(cap)))


main()
