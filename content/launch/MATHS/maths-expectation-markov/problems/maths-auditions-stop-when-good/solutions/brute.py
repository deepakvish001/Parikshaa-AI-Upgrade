import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    rows = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    cards = sum(w for _, w in rows)
    sets = [(0, 0)]
    for v, w in rows:
        sets += [(k + w, s + v * w) for k, s in sets]
    for c in data[2 + 2 * m:]:
        best = max(Fraction(s - c * cards, k) for k, s in sets[1:])
        print(best.numerator, best.denominator)


main()
