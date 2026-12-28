import sys
import numpy as np


def shared_jersey(n, d):
    if n > d:
        return 1.0, 1.0
    if n == 1:
        return 0.0, 0.0
    used = np.arange(1, n)
    log_clear = np.log1p(-used / d).sum()
    p = 1.0 - np.prod(1.0 - used / d)
    return p, (1.0 / p if p > 0 else 0.0)


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        p, one_in = shared_jersey(int(data[1 + 2 * c]), int(data[2 + 2 * c]))
        print("%.9f %.6f" % (p, one_in))


main()
