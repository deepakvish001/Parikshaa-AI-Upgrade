import sys
import numpy as np


def window_facts(a, b, x):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, a, b = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + m], dtype=np.float64)
        at += m
        mean, variance, density, by_then = window_facts(a, b, x)
        print("%.6f %.6f" % (mean, variance))
        for h, f in zip(density, by_then):
            print("%.6f %.6f" % (h, f))


main()
