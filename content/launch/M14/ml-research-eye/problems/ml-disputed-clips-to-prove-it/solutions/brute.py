import sys
from fractions import Fraction
from math import comb


def proved(b, c, alpha):
    d = b + c
    return b > c and Fraction(2 * sum(comb(d, k) for k in range(b, d + 1)), 2 ** d) <= alpha


def clips_needed(p, q, alpha, want, cap):
    chance = {(0, 0): 1.0}
    known = {}
    for n in range(1, cap + 1):
        new = {}
        for (b, c), w in chance.items():
            for key, v in (((b + 1, c), w * p), ((b, c + 1), w * q), ((b, c), w * (1 - p - q))):
                if v > 0:
                    new[key] = new.get(key, 0.0) + v
        chance = new
        power = 0.0
        for key, w in chance.items():
            if key not in known:
                known[key] = proved(key[0], key[1], alpha)
            if known[key]:
                power += w
        if power >= want:
            return n, power
    return -1, power


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, alpha, want, cap = data[1 + 5 * i:6 + 5 * i]
        print("%d %.8f" % clips_needed(float(p), float(q), Fraction(alpha), float(want), int(cap)))


main()
