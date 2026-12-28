import sys
import numpy as np
from math import exp, lgamma, log


def binom(d, k, s):
    if k > d or (s >= 1.0 and k < d):
        return 0.0
    rest = (d - k) * log(1.0 - s) if k < d else 0.0
    return exp(lgamma(d + 1) - lgamma(k + 1) - lgamma(d - k + 1) + k * log(s) + rest)


def win_given_disputed(s, alpha, top):
    g = np.zeros(top + 1)
    k, fair, real = 1, 0.0, 0.0
    for d in range(1, top + 1):
        fair += 0.5 * binom(d - 1, k - 1, 0.5)
        real += s * binom(d - 1, k - 1, s)
        if 2 * fair > alpha:
            fair -= binom(d, k, 0.5)
            real -= binom(d, k, s)
            k += 1
        g[d] = real
    return g


def clips_needed(p, q, alpha, want, cap):
    from statistics import NormalDist
    z = NormalDist().inv_cdf
    e = p - q
    n = int(np.ceil(((z(1 - alpha / 2) * (p + q) ** 0.5 + z(want) * (p + q - e * e) ** 0.5) / e) ** 2))
    if n <= cap:
        return n, want
    r = min(1.0, p + q)
    g = win_given_disputed(min(1.0, p / (p + q)), alpha, cap)
    v = np.zeros(cap + 1)
    v[0] = 1.0
    for n in range(1, cap + 1):
        mid, side = n * r, 10 * (n * r * (1 - r)) ** 0.5 + 30
        lo, hi = max(1, int(mid - side)), min(n, int(mid + side))
        v[lo:hi + 1] = v[lo:hi + 1] * (1 - r) + v[lo - 1:hi] * r
        v[0] *= 1 - r
        power = float(v[lo:hi + 1] @ g[lo:hi + 1])
        if power >= want:
            return n, power
    return -1, power


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, alpha, want, cap = data[1 + 5 * i:6 + 5 * i]
        print("%d %.8f" % clips_needed(float(p), float(q), float(alpha), float(want), int(cap)))


main()
