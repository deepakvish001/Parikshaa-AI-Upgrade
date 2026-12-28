import sys
import numpy as np


def calm_orders(old, new):
    past = np.sign(old) * np.log1p(np.abs(old))
    fresh = np.sign(new) * np.log1p(np.abs(new))
    raw = np.quantile(old, [0.25, 0.5, 0.75], axis=0)
    low, middle, high = np.sign(raw) * np.log1p(np.abs(raw))
    width = high - low
    width = np.where(width == 0, 1.0, width)
    return (fresh - middle) / width


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        old = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        new = np.array(data[at:at + m * d], dtype=np.int64).reshape(m, d)
        at += m * d
        for row in calm_orders(old, new):
            print(" ".join("%.6f" % v for v in row))


main()
