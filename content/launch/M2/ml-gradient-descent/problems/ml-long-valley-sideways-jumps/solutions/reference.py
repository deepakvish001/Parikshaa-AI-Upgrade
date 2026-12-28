import sys
import numpy as np


def valley_report(a, b, w0, c, s, k):
    jumping = np.count_nonzero((s * a > 1) & (w0 != b))
    low, high = a.min(), a.max()
    best_step = 2 / (low + high)
    best_factor = (high - low) / (high + low)
    new = a * c**2
    scaled_factor = (new.max() - new.min()) / (new.max() + new.min())
    return int(jumping) * k, best_step, best_factor, scaled_factor


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, s, k = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + 4 * d], dtype=np.float64).reshape(4, d)
        at += 4 * d
        a, b, w0, c = rows
        print("%d %.9f %.9f %.9f" % valley_report(a, b, w0, c, s, k))


main()
