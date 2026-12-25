import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, c = d[0], d[1], d[2]
    t = [(d[3 + 3 * i], d[4 + 3 * i], d[5 + 3 * i]) for i in range(n)]
    p, q = -1, 1
    for group in combinations(t, k):
        if max(Counter(x[0] for x in group).values()) > c:
            continue
        x = sum(g[1] for g in group)
        y = sum(g[2] for g in group)
        if x * q > p * y:
            p, q = x, y
    f = Fraction(p, q)
    print(f.numerator, f.denominator)


from itertools import combinations
from collections import Counter
from fractions import Fraction

main()
