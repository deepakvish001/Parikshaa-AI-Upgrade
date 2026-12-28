import sys
import numpy as np


def by_chord(f, x0, x1, tol, limit):
    return x1, "spent"


def by_slope(f, slope, x1, tol, limit):
    return x1, "spent"


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        x0, x1, tol = map(float, data[at + 1:at + 4])
        limit = int(data[at + 4])
        at += 5
        pump = np.polynomial.Polynomial([float(v) for v in data[at:at + m + 1]])
        bend = pump.deriv()
        at += m + 1
        runs = [0]

        def f(x):
            runs[0] += 1
            return float(pump(x))

        def slope(x):
            runs[0] += 1
            return float(bend(x))

        x, word = by_chord(f, x0, x1, tol, limit)
        print("%.9f %s %d" % (x, word, runs[0]))
        runs[0] = 0
        x, word = by_slope(f, slope, x1, tol, limit)
        print("%.9f %s %d" % (x, word, runs[0]))


main()
