import sys
import math


def bad_twice(h, w):
    tall = max(0, h)
    out = max(0, h - w)
    return tall * tall - out * out


def meet_chance(P, Q, a, b):
    # Return (p, q): the chance that they meet, in lowest terms.
    total = 2 * P * Q
    late_meena = bad_twice(Q - a, P)  # viz: meena
    late_ravi = bad_twice(P - b, Q)  # viz: ravi
    good = total - late_meena - late_ravi
    g = math.gcd(good, total)
    return good // g, total // g


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(*meet_chance(*data[1 + 4 * k:5 + 4 * k]))


main()
