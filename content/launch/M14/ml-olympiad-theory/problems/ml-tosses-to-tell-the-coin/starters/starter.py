import sys
import numpy as np


def tosses_needed(p, q, s, delta):
    return 0, 0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, s, delta = (float(v) for v in data[at:at + 4])
        at += 4
        n, k, error = tosses_needed(p, q, s, delta)
        print(int(n), int(k), "%.9e" % error)


main()
