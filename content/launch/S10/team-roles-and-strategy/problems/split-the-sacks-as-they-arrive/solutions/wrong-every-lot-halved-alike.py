import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    total = Fraction(0)
    out = []
    for x, y in zip(data[1:n + 1], data[n + 1:]):
        total += Fraction(x * y, x + y)
        if total.denominator > 10**30:
            total = total.limit_denominator(10**9)
        out.append(f"{total.numerator} {total.denominator}")
    print("\n".join(out))


main()
