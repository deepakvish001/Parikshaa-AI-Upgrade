import sys
from math import gcd


def good_bench(R, C, wet, dead):
    # Return (p, q): the probability that a random bench is good.
    bad_rows = set()
    for row in wet:
        bad_rows.add(row)  # viz: row
    bad_columns = set()
    for column in dead:
        bad_columns.add(column)  # viz: column
    good = (R - len(bad_rows)) * (C - len(bad_columns))
    total = R * C
    from fractions import Fraction
    guess = Fraction(good / total).limit_denominator(10**6)
    return guess.numerator, guess.denominator


def main():
    data = list(map(int, sys.stdin.read().split()))
    R, C, m, k = data[:4]
    print(*good_bench(R, C, data[4:4 + m], data[4 + m:]))


main()
