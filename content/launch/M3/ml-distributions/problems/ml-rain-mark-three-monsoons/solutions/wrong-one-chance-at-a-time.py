import sys
import math
import numpy as np

_half_erfc = np.frompyfunc(lambda y: math.erfc(y) / 2, 1, 1)


def bell_cdf(z):
    """The chance that a value from the bell with mean 0 and sd 1 is at most z, for an array of any shape."""
    return _half_erfc(np.asarray(z) * -math.sqrt(0.5)).astype(np.float64)


def rain_marks(weights, means, sds, chances):
    share = weights / weights.sum()
    first, last = (means - 8 * sds).min(), (means + 8 * sds).max()
    out = []
    for q in chances:
        lo, hi = first, last
        for _ in range(45):
            mid = (lo + hi) / 2
            if bell_cdf((mid - means) / sds) @ share < q:
                lo = mid
            else:
                hi = mid
        out.append((lo + hi) / 2)
    return np.array(out)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        weights = np.array(data[at:at + k], dtype=np.int64)
        at += k
        means = np.array(data[at:at + k], dtype=np.float64)
        at += k
        sds = np.array(data[at:at + k], dtype=np.float64)
        at += k
        chances = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print(" ".join("%.9f" % x for x in rain_marks(weights, means, sds, chances)))


main()
