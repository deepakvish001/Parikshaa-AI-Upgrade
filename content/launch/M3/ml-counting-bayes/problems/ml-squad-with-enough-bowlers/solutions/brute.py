import sys
from fractions import Fraction


def enough_bowlers(n, bowlers, k, least):
    chance = {0: Fraction(1)}
    for drawn in range(k):
        left = n - drawn
        after = {}
        for got, p in chance.items():
            in_bag = bowlers - got
            others = left - in_bag
            if in_bag > 0:
                after[got + 1] = after.get(got + 1, 0) + p * Fraction(in_bag, left)
            if others > 0:
                after[got] = after.get(got, 0) + p * Fraction(others, left)
        chance = after
    return float(sum(p for got, p in chance.items() if got >= least))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        n, bowlers, k, least = data[1 + 4 * c:5 + 4 * c]
        print("%.9f" % enough_bowlers(n, bowlers, k, least))


main()
