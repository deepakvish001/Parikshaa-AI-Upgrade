import sys
from math import gcd


def one_duty(L, R, a, b):
    # Return (p, q): the probability of exactly one duty.
    both_step = a // gcd(a, b) * b

    def upto(m):
        water = m // a  # viz: water
        gate = m // b  # viz: gate
        both = m // both_step  # viz: both
        return water + gate - 2 * both

    good = upto(R) - upto(L - 1)
    total = R - L + 1
    g = gcd(good, total)
    return good // g, total // g


def main():
    L, R, a, b = map(int, sys.stdin.read().split())
    print(*one_duty(L, R, a, b))


main()
