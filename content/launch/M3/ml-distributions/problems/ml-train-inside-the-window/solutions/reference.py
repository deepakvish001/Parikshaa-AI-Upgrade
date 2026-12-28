import sys
import numpy as np


def window_facts(a, b, x):
    width = b - a
    inside = (x >= a) & (x <= b)
    density = np.where(inside, 1.0 / width, 0.0)
    by_then = np.clip((x - a) / width, 0.0, 1.0)
    return (a + b) / 2, width ** 2 / 12, density, by_then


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
