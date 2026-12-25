import sys
from fractions import Fraction


def show(f):
    return "%d/%d" % (f.numerator, f.denominator)


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        a, b, c, d, k = data[1 + 5 * i: 6 + 5 * i]
        x = Fraction(a, b)
        y = Fraction(c, d)
        print(" ".join(show(f) for f in (x * y, x * k, k * x, k * x * y)))


main()
