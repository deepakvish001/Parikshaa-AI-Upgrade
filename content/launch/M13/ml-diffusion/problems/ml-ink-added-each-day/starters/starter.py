import sys
import numpy as np


def picture_left(T, first, last, line):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T = int(data[at])
        first, last, line = (float(x) for x in data[at + 1:at + 4])
        at += 4
        share, day = picture_left(T, first, last, line)
        print(int(day))
        print(" ".join("%.6f" % s for s in share))


main()
