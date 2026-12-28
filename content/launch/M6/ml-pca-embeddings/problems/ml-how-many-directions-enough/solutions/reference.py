import sys
import numpy as np


def keep_enough(s, n, d, percent):
    variances = s ** 2 / (n - 1)
    total = variances.sum()
    if total == 0:
        return variances, np.zeros(len(s)), 0, d
    shares = variances / total
    running = np.cumsum(shares)
    k = int(np.argmax(running >= percent / 100 - 1e-9)) + 1
    stored = k * (n + d) + d
    return variances, shares, k, stored


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, percent = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        r = min(n, d)
        s = np.array(data[at:at + r], dtype=np.float64)
        at += r
        variances, shares, k, stored = keep_enough(s, n, d, percent)
        print(" ".join("%.6f" % v for v in variances))
        print(" ".join("%.6f" % v for v in shares))
        print(k, stored)


main()
