import sys
import numpy as np


def try_rates(a, c, start, rates, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        a, c, start = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        rates = np.array(data[at:at + m], dtype=np.float64)
        at += m
        names, places = try_rates(a, c, start, rates, k)
        for name, x in zip(names, places):
            print(name, "far" if np.isinf(x) else "%.6f" % x)


main()
