import sys
from math import gcd


def total_chance(a, b, s):
    # Return (p, q): the probability that the two chits add up to s.
    good = 1 if 2 <= s <= a + b else 0
    total = a + b - 1
    g = gcd(good, total)
    return good // g, total // g


def main():
    a, b, s = map(int, sys.stdin.read().split())
    print(*total_chance(a, b, s))


main()
