import sys
from fractions import Fraction


def main():
    n, m, k, *v = map(int, sys.stdin.read().split())
    times = sorted(Fraction(d, s) for d in v[:n] for s in v[n:])
    print("%.9f" % float(times[k - 1]))


main()
