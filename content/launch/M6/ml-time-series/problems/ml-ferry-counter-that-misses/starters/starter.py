import sys
import numpy as np


def follow_counter(readings, level0, trend0, spread, shake, bend, noise):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        numbers = [float(v) for v in data[at + 1:at + 7]]
        at += 7
        readings = np.array([np.nan if v == "-" else float(v) for v in data[at:at + n]])
        at += n
        levels, variances, fit = follow_counter(readings, *numbers)
        print(" ".join("%.7f" % v for v in levels))
        print(" ".join("%.7f" % v for v in variances))
        print("%.7f" % fit)


main()
