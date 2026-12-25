import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, A, B = map(int, data[1 + 4 * i:5 + 4 * i])
        x = Fraction(p, q)
        best = None
        for b in range(1, B + 1):
            for a in range(1, A + 1):
                v = Fraction(a, b)
                key = (abs(v - x), v)
                if best is None or key < best:
                    best = key
        print(best[1].numerator, best[1].denominator)


main()
