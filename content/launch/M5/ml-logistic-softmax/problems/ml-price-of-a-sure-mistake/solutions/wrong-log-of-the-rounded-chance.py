import sys
import numpy as np


def guess_prices(z, rained, rain, dry):
    side = np.where(rained == 1, 1.0, -1.0)[:, None]
    p = 1 / (1 + np.exp(-z))
    y = rained[:, None]
    price = -(y * np.log(p) + (1 - y) * np.log(1 - p))
    c = np.where(rained == 1, rain, dry)
    total = c.sum()
    if total == 0:
        return np.zeros(z.shape[1])
    return c @ price / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        rain, dry = float(data[at + 2]), float(data[at + 3])
        at += 4
        rained = np.array(data[at:at + n], dtype=np.int64)
        at += n
        z = np.array(data[at:at + n * m], dtype=np.float64).reshape(n, m)
        at += n * m
        print(" ".join("%.9f" % v for v in guess_prices(z, rained, rain, dry)))


main()
