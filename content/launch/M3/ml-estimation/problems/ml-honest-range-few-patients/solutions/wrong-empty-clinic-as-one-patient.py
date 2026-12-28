import sys
import numpy as np


def two_ranges(k, n, z):
    m = np.maximum(n, 1).astype(np.float64)
    none = np.zeros(len(n), dtype=bool)
    seen = k / m
    half = z * np.sqrt(seen * (1 - seen) / m)
    plain_low = np.where(none, 0.0, np.clip(seen - half, 0, 1))
    plain_high = np.where(none, 1.0, np.clip(seen + half, 0, 1))
    grow = 1 + z * z / m
    middle = (seen + z * z / (2 * m)) / grow
    reach = z * np.sqrt(seen * (1 - seen) / m + (z / (2 * m)) ** 2) / grow
    low = np.where(none, 0.0, np.clip(middle - reach, 0, 1))
    high = np.where(none, 1.0, np.clip(middle + reach, 0, 1))
    return plain_low, plain_high, low, high


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, z = int(data[at]), float(data[at + 1])
        at += 2
        k = np.array(data[at:at + r], dtype=np.int64)
        at += r
        n = np.array(data[at:at + r], dtype=np.int64)
        at += r
        a, b, c, d = two_ranges(k, n, z)
        for i in range(r):
            print("%.9f %.9f %.9f %.9f" % (a[i], b[i], c[i], d[i]))


main()
