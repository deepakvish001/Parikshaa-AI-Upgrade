import sys
import numpy as np


def by_chord(f, x0, x1, tol, limit):
    a, fa = x0, f(x0)
    b, fb = x1, f(x1)
    runs = 2
    while True:
        if abs(fb) <= tol:
            return b, "found"
        if runs >= limit:
            return b, "spent"
        if abs(fb - fa) <= 1e-9:
            return b, "flat"
        c = b - fb * (b - a) / (fb - fa)
        a, fa = b, f(b)
        b, fb = c, f(c)
        runs += 1


def by_slope(f, slope, x1, tol, limit):
    x, miss = x1, f(x1)
    runs = 1
    while True:
        if abs(miss) <= tol:
            return x, "found"
        if runs >= limit:
            return x, "spent"
        s = slope(x)
        runs += 1
        if abs(s) <= 1e-9:
            return x, "flat"
        if runs >= limit:
            return x, "spent"
        x = x - miss / s
        miss = f(x)
        runs += 1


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
