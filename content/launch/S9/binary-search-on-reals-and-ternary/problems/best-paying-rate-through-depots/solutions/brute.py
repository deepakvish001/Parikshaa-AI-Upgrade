import sys
from fractions import Fraction


def main():
    n, hop, *v = map(int, sys.stdin.read().split())
    pay, minutes = v[:n], v[n:]
    best = Fraction(0)
    for mask in range(1 << (n - 2)):
        halts = [0] + [i for i in range(1, n - 1) if mask >> (i - 1) & 1] + [n - 1]
        if all(b - a <= hop for a, b in zip(halts, halts[1:])):
            best = max(best, Fraction(sum(pay[i] for i in halts), sum(minutes[i] for i in halts)))
    print("%.9f" % float(best))


main()
