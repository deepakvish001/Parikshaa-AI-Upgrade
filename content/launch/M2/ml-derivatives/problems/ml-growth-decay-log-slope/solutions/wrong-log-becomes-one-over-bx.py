import sys
import numpy as np


def slope_of_sum(kinds, a, b, x):
    e, l, p = kinds == "exp", kinds == "log", kinds == "pow"
    grow = np.sum(a[e] * b[e] * np.exp(b[e] * x))
    logs = np.sum(a[l] / (b[l] * x))
    powers = np.sum(a[p] * b[p] * x ** (b[p] - 1))
    return grow + logs + powers


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, x = int(data[at]), float(data[at + 1])
        at += 2
        rows = data[at:at + 3 * n]
        at += 3 * n
        kinds = np.array(rows[0::3])
        a = np.array(rows[1::3], dtype=np.float64)
        b = np.array(rows[2::3], dtype=np.float64)
        print("%.6f" % slope_of_sum(kinds, a, b, x))


main()
