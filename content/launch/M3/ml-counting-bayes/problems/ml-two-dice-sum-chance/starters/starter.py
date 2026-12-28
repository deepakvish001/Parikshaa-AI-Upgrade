import sys
import numpy as np


def reach_chance(a, b, s):
    pass


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, s = (int(v) for v in data[1 + 3 * i:4 + 3 * i])
        print("%.6f" % reach_chance(a, b, s))


main()
