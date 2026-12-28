import sys
import numpy as np


def cloth_line(x, y):
    x_mid, y_mid = x.mean(), y.mean()
    if x.max() == x.min():
        return 0.0, y_mid
    u = x - x_mid
    v = y - y_mid
    n = len(x)
    slope = (n * (x @ y) - x.sum() * y.sum()) / (n * (x @ x) - x.sum() ** 2)
    return slope, y_mid - slope * x_mid


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        y = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        slope, height = cloth_line(x, y)
        print("%.6f %.6f" % (slope, height))


main()
