import sys
from fractions import Fraction
from functools import lru_cache


def main():
    n, d, h, r = map(int, sys.stdin.read().split())

    @lru_cache(maxsize=None)
    def wait(album, spares):
        if bin(album).count("1") + spares // d >= n:
            return Fraction(0)
        total = Fraction(0)
        for design in range(n):
            if album >> design & 1:
                total += wait(album, spares + 1)
            else:
                total += wait(album | 1 << design, spares)
        return 1 + total / n

    value = wait((1 << h) - 1, r)
    m = 998244353
    print(value.numerator % m * pow(value.denominator % m, -1, m) % m)


main()
