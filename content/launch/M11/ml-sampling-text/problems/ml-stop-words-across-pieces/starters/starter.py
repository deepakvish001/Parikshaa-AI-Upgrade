import sys
import numpy as np


def cut_at_stop(pieces, stops):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + a]
        at += a
        stops = data[at:at + b]
        at += b
        text, number = cut_at_stop(pieces, stops)
        print('"%s" %d' % (text, number))


main()
