import sys
import math
from fractions import Fraction


def tomorrow_sale(days, sales, half):
    if len(days) == 1:
        return float(sales[0]), 0.0, 0.0
    w = [Fraction(0.5 ** ((days[-1] - d) / half)) for d in days]
    s0 = sum(w)
    s1 = sum(a * d for a, d in zip(w, days))
    s2 = sum(a * d * d for a, d in zip(w, days))
    t0 = sum(a * y for a, y in zip(w, sales))
    t1 = sum(a * d * y for a, d, y in zip(w, days, sales))
    det = s0 * s2 - s1 * s1
    q = (s0 * t1 - s1 * t0) / det
    p = (s2 * t0 - s1 * t1) / det
    miss = sum(a * (y - p - q * d) ** 2 for a, d, y in zip(w, days, sales)) / s0
    return float(p + q * (days[-1] + 1)), float(q), math.sqrt(float(miss))


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, half = data[at], data[at + 1]
        at += 2
        days = data[at:at + n]
        at += n
        sales = data[at:at + n]
        at += n
        print("%.6f %.6f %.6f" % tomorrow_sale(days, sales, half))


main()
