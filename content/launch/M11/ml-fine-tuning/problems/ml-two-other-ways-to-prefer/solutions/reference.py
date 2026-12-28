import sys
import numpy as np


def two_ways(good, bad, tau, ratio, thumb, other, beta, c):
    off = good - bad - 1.0 / (2.0 * tau)
    pair_loss = (off ** 2).mean()
    pair_slope = 2.0 * off
    z = max(0.0, other.mean())
    ups = int((thumb == 1).sum())
    downs = len(thumb) - ups
    lam = c * downs / ups if ups and downs else 1.0
    sign = np.where(thumb == 1, 1.0, -1.0)
    weight = np.where(thumb == 1, lam, 1.0)
    x = sign * beta * (ratio - z)
    p = np.exp(-np.logaddexp(0.0, -x))
    q = np.exp(-np.logaddexp(0.0, x))
    single_loss = (weight * q).mean()
    single_slope = -weight * sign * beta * p * q
    return pair_loss, pair_slope, single_loss, single_slope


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
