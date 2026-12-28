import sys
import math
import numpy as np

_half_erfc = np.frompyfunc(lambda y: math.erfc(y) / 2, 1, 1)


def bell_cdf(z):
    """The chance that a value from the bell with mean 0 and sd 1 is at most z, for an array of any shape."""
    return _half_erfc(np.asarray(z) * -math.sqrt(0.5)).astype(np.float64)


def bell_gap(counts, n):
    # TODO: your code here
    return 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        counts = np.array(data[at:at + m + 1], dtype=np.int64)
        at += m + 1
        print("%.9f %.9f %.9f" % tuple(bell_gap(counts, n)))


main()
