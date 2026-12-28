import sys
import numpy as np


def fit_line(x, y, rate, steps):
    w, b = 0.0, 0.0
    x = x.ravel()
    for _ in range(steps):
        miss = w * x + b - y
        for_w = 2 * np.mean(miss * x)
        w = w - rate * for_w
        for_b = 2 * np.mean(w * x + b - y)
        b = b - rate * for_b
    return w, b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, steps, rate = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64).reshape(n, 1)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w, b = fit_line(x, y, rate, steps)
        print("%.6f %.6f" % (w, b))


main()
