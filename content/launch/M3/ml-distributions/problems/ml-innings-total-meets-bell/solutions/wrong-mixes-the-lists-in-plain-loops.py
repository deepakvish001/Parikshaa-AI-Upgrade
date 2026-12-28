import sys
import math
import numpy as np

_half_erfc = np.frompyfunc(lambda y: math.erfc(y) / 2, 1, 1)


def bell_cdf(z):
    """The chance that a value from the bell with mean 0 and sd 1 is at most z, for an array of any shape."""
    return _half_erfc(np.asarray(z) * -math.sqrt(0.5)).astype(np.float64)


def bell_gap(counts, n):
    p = (counts / counts.sum()).tolist()
    one = sum(r * c for r, c in enumerate(p))
    if np.count_nonzero(counts) == 1:
        return n * one, 0.0, 0.0
    mean = n * one
    spread = math.sqrt(n * sum(c * (r - one) ** 2 for r, c in enumerate(p)))
    total = [1.0]
    for _ in range(n):
        new = [0.0] * (len(total) + len(p) - 1)
        for s, old in enumerate(total):
            for r, c in enumerate(p):
                new[s + r] += old * c
        total = new
    bell = bell_cdf((np.arange(len(total)) + 0.5 - mean) / spread).tolist()
    so_far, gap = 0.0, 0.0
    for chance, b in zip(total, bell):
        so_far += chance
        gap = max(gap, abs(so_far - b))
    return mean, spread, gap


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
