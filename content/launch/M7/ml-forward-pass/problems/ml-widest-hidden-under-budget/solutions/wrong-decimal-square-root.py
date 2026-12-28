import sys
import math

import numpy as np


def widest_hidden(d, c, depth, bias, budget):
    a = depth - 1
    b = d + c + bias * depth
    room = budget - bias * c
    if room < a + b:
        return 0, budget
    if a == 0:
        h = room // b
    else:
        h = int((np.sqrt(float(b * b + 4 * a * room)) - b) / (2 * a))
    return h, room - (a * h + b) * h


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for i in range(data[0]):
        h, left = widest_hidden(*data[1 + 5 * i:6 + 5 * i])
        print(int(h), int(left))


main()
