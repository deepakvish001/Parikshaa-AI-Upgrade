import sys
from fractions import Fraction


def main():
    n, k, w, *rolls = map(int, sys.stdin.read().split())
    best = Fraction(0)
    for a in rolls:
        for j in range(1, k + 1):
            length = Fraction(a + w, j) - w
            if length <= best:
                break
            if sum(int((b + w) / (length + w)) for b in rolls) >= k:
                best = length
    print("%.9f" % float(best))


main()
