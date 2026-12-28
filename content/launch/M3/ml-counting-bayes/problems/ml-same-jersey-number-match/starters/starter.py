import sys
import numpy as np


def shared_jersey(n, d):
    return 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        p, one_in = shared_jersey(int(data[1 + 2 * c]), int(data[2 + 2 * c]))
        print("%.9f %.6f" % (p, one_in))


main()
