import sys
import numpy as np


def chain_slopes(x, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        x, k = float(data[at]), int(data[at + 1])
        at += 2
        steps = [(data[at + 2 * i], float(data[at + 2 * i + 1])) for i in range(k)]
        at += 2 * k
        y, slopes = chain_slopes(x, steps)
        print("%.6f" % (y + 0.0))
        print(" ".join("%.6f" % (g + 0.0) for g in slopes))


main()
