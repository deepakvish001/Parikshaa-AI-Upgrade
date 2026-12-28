import sys
import numpy as np


def two_ways(good, bad, tau, ratio, thumb, other, beta, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, k = (int(x) for x in data[at:at + 3])
        tau, beta, c = (float(x) for x in data[at + 3:at + 6])
        at += 6
        parts = []
        for size in (m, m, n, n, k):
            parts.append(np.array(data[at:at + size], dtype=np.float64))
            at += size
        good, bad, ratio, thumb, other = parts
        a, b, d, e = two_ways(good, bad, tau, ratio, thumb.astype(np.int64), other, beta, c)
        print("%.8f" % a)
        print(" ".join("%.8f" % (x + 0.0) for x in b))
        print("%.8f" % d)
        print(" ".join("%.8f" % (x + 0.0) for x in e))


main()
