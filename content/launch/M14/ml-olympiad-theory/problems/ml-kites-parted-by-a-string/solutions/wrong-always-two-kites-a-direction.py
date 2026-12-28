import sys
import math

import numpy as np


def count_partings(n, d, g, q):
    free = d + 1 - g

    def tail(tosses, heads):
        """ln of the chance of at most `heads` heads, for heads up to half of the tosses."""
        k = np.arange(heads, 0, -1, dtype=np.float64)
        rest = 1 + np.cumprod(k / (tosses - k + 1)).sum()
        top = math.lgamma(tosses + 1) - math.lgamma(heads + 1) - math.lgamma(tosses - heads + 1)
        return top + math.log(rest) - tosses * math.log(2)

    def share_ln(kites):
        tosses, heads = kites - 1, free - 1
        if heads >= tosses:
            return 0.0
        if 2 * heads <= tosses:
            return tail(tosses, heads)
        return math.log1p(-math.exp(tail(tosses, tosses - heads - 1)))

    need = math.log(q - 1e-7)
    lo, hi = free, 2 * free + 2
    while share_ln(hi) > need:
        lo, hi = hi, 2 * hi
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if share_ln(mid) > need:
            lo = mid
        else:
            hi = mid
    now = share_ln(n)
    return now + n * math.log(2), math.exp(now), 2 * free


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, g = (int(x) for x in data[at:at + 3])
        q = float(data[at + 3])
        at += 4
        print("%.9f %.9f %d" % count_partings(n, d, g, q))


main()
