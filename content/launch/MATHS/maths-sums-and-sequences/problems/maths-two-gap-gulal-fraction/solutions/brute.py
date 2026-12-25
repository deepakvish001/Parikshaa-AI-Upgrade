import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        total = Fraction(0)
        for k in range(a, b + 1):
            total += Fraction(2, k * (k + 2))
        print(total.numerator, total.denominator)


main()
