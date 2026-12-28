import sys
from decimal import Decimal, getcontext

getcontext().prec = 60


def log_chance(rate, total, days):
    """log of the register's probability, without the k! that no rate changes."""
    return total * rate.ln() - days * rate - days * (1 - (-rate).exp()).ln()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = [int(x) for x in data[at + 1:at + 1 + n]]
        at += 1 + n
        if max(counts) == 1:
            print("0.000000000 0.000000000 1.000000000")
            continue
        total = sum(counts)
        lo, hi = Decimal(0), Decimal(max(counts) + 1)
        for _ in range(120):
            a, b = lo + (hi - lo) * 9 / 20, lo + (hi - lo) * 11 / 20
            if log_chance(a, total, n) < log_chance(b, total, n):
                lo = a
            else:
                hi = b
        rate = (lo + hi) / 2
        h = rate / 10 ** 9
        bend = (log_chance(rate + h, total, n) - 2 * log_chance(rate, total, n) + log_chance(rate - h, total, n)) / (h * h)
        print("%.9f %.9f %.9f" % (rate, 1 / (-bend).sqrt(), (-rate).exp()))


main()
