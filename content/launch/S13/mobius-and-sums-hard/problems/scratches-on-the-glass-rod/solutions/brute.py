import sys
from fractions import Fraction


def main():
    n = int(sys.stdin.read())
    marks = {Fraction(0), Fraction(1)}
    for k in range(1, n + 1):
        for i in range(1, k):
            marks.add(Fraction(i, k))
    marks = sorted(marks)
    total = 0
    for left, right in zip(marks, marks[1:]):
        fineness = 1 / (right - left)
        assert fineness.denominator == 1
        total += fineness.numerator
    print(total % 998244353)


main()
