import sys
from math import gcd


def total_chance(a, b, s):
    # Return (p, q): the probability that the two chits add up to s.
    good = 0
    good = max(0, min(s - 1, a + b + 1 - s))
    total = a * b
    g = gcd(good, total)
    return good // g, total // g


def main():
    a, b, s = map(int, sys.stdin.read().split())
    print(*total_chance(a, b, s))


main()
