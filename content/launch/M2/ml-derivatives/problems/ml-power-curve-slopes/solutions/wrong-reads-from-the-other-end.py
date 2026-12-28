import sys
import numpy as np


def power_slopes(coef, xs):
    coef = coef[::-1]
    total = np.zeros(len(xs))
    for k in range(len(coef) - 1, 0, -1):
        total = total * xs + k * coef[k]
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        coef = np.array(data[at:at + n], dtype=np.float64)
        at += n
        xs = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print(" ".join("%.6f" % v for v in power_slopes(coef, xs)))


main()
