import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    b = data[n + 1:]
    for k in range(1, n + 1):
        best = None
        for j in range(k):
            others = [i for i in range(k) if i != j]
            for mask in range(1 << (k - 1)):
                first = 0
                second = 0
                for bit, i in enumerate(others):
                    if mask >> bit & 1:
                        first += a[i]
                    else:
                        second += b[i]
                share = Fraction(second + b[j] - first, a[j] + b[j])
                share = min(Fraction(1), max(Fraction(0), share))
                here = max(first + share * a[j], second + (1 - share) * b[j])
                if best is None or here < best:
                    best = here
        print(best.numerator, best.denominator)


main()
