import sys
import math

import numpy as np


def widest_hidden(d, c, depth, bias, budget):
    # TODO: your code here
    return 0, 0


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for i in range(data[0]):
        h, left = widest_hidden(*data[1 + 5 * i:6 + 5 * i])
        print(int(h), int(left))


main()
