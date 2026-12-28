import sys
import numpy as np


def shared_jersey(n, d):
    if n > d:
        return 1.0, 1.0
    if n == 1:
        return 0.0, 0.0
    used = np.arange(1, n)
    log_clear = (n - 1) * np.log1p(-1.0 / d) if d > 1 else -np.inf
    p = -np.expm1(log_clear)
    return p, 1.0 / p


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        p, one_in = shared_jersey(int(data[1 + 2 * c]), int(data[2 + 2 * c]))
        print("%.9f %.6f" % (p, one_in))


main()
