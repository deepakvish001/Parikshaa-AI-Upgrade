import sys
import numpy as np


def best_divisor(values, n):
    if values.max() == values.min():
        return n - 1, 0.0, 0.0, 0.0
    gap = values - values[0]
    gap = gap - gap.mean()
    square = gap * gap
    a, b, d, e = (np.mean(values ** p) for p in (1, 2, 3, 4))
    true = b - a * a
    fourth = e - 4 * a * d + 6 * a * a * b - 3 * a ** 4
    mean = (n - 1) * true
    spread = (n - 1) ** 2 * (fourth / n - true * true * (n - 3) / (n * (n - 1)))
    c = (spread + mean * mean) / (mean * true)
    bias = mean / c - true
    var = spread / (c * c)
    return c, bias, var, bias * bias + var


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        values = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print("%.9f %.9f %.9f %.9f" % tuple(best_divisor(values, n)))


main()
