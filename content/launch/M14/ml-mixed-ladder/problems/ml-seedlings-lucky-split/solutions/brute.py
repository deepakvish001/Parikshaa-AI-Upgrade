import sys
from fractions import Fraction
from itertools import combinations


def lucky_gap(a, b):
    plants = a + b
    real = abs(Fraction(sum(a), len(a)) - Fraction(sum(b), len(b)))
    hits = every = 0
    for chosen in combinations(range(len(plants)), len(a)):
        one = [plants[i] for i in chosen]
        two = [plants[i] for i in range(len(plants)) if i not in chosen]
        gap = abs(Fraction(sum(one), len(one)) - Fraction(sum(two), len(two)))
        every += 1
        if gap >= real:
            hits += 1
    return hits, hits / every


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        na, nb = data[at], data[at + 1]
        at += 2
        a, b = data[at:at + na], data[at + na:at + na + nb]
        at += na + nb
        hits, share = lucky_gap(a, b)
        print("%d %.6f" % (hits, share))


main()
