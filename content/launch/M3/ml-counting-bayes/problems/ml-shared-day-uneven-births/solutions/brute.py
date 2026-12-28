import sys
from fractions import Fraction
from itertools import combinations


def shared_day(births, sizes):
    total = sum(births)
    chance = [Fraction(b, total) for b in births]
    out = []
    for s in sizes:
        clear = Fraction(0)
        if s <= len(births):
            for days in combinations(chance, s):
                term = Fraction(1)
                for i, p in enumerate(days):
                    term *= p * (i + 1)
                clear += term
        out.append(float(1 - clear))
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        d, q = data[at], data[at + 1]
        at += 2
        births = data[at:at + d]
        at += d
        sizes = data[at:at + q]
        at += q
        print(" ".join("%.9f" % x for x in shared_day(births, sizes)))


main()
