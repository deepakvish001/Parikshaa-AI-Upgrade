import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    a = data[2 : n + 3]
    c = [0] + data[n + 3 : 2 * n + 2]
    for s in data[2 * n + 2 : 2 * n + 2 + q]:
        best = None
        for l in range(s + 1):
            for r in range(s, n + 1):
                if a[l] < 0 or a[r] < 0:
                    continue
                if l == r:
                    value = Fraction(a[s])
                elif l == s or r == s:
                    continue
                else:
                    value = a[l] * (r - s) + a[r] * (s - l)
                    for j in range(l + 1, r):
                        value -= 2 * (min(s, j) - l) * (r - max(s, j)) * c[j]
                    value = Fraction(value, r - l)
                if best is None or value > best:
                    best = value
        print(best.numerator, best.denominator)


main()
