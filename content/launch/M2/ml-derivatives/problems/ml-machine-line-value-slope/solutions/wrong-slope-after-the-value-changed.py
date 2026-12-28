import sys
import numpy as np


def line_value_slope(steps, x):
    value = x.copy()
    slope = np.ones(len(x))
    for name, c in steps:
        if name == "add":
            value = value + c
        elif name == "scale":
            slope = slope * c
            value = value * c
        elif name == "power":
            k = int(c)
            own = k * value ** (k - 1) if k > 0 else np.zeros(len(x))
            slope = slope * own
            value = value ** k
        elif name == "exp":
            value = np.exp(value)
            slope = slope * value
        elif name == "log":
            value = np.log(value)
            slope = slope / value
        else:
            value = np.tanh(value)
            slope = slope * (1.0 - value ** 2)
    return value, slope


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
