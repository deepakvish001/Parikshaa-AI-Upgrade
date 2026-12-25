import sys
from fractions import Fraction
from functools import lru_cache

M = 998244353


@lru_cache(maxsize=None)
def go(a, b, c):
    for i, left in enumerate((a, b, c)):
        if left == 0:
            return tuple(Fraction(int(i == k)) for k in range(3))
    total = a + b + c
    one, two, three = go(a - 1, b, c), go(a, b - 1, c), go(a, b, c - 1)
    return tuple(Fraction(a, total) * one[k] + Fraction(b, total) * two[k] + Fraction(c, total) * three[k] for k in range(3))


def main():
    data = list(map(int, sys.stdin.read().split()))
    for t in range(data[0]):
        a, b, c = data[1 + 3 * t:4 + 3 * t]
        print(*[p.numerator * pow(p.denominator, -1, M) % M for p in go(a, b, c)])


main()
