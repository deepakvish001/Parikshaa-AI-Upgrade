import sys
import numpy as np


def line_value_slope(steps, x):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        steps = []
        for _ in range(k):
            steps.append((data[at], float(data[at + 1])))
            at += 2
        x = np.array(data[at:at + m], dtype=np.float64)
        at += m
        value, slope = line_value_slope(steps, x)
        print(" ".join("%.9f" % v for v in value))
        print(" ".join("%.9f" % v for v in slope))


main()
