import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    p = [int(x) for x in data[2 + n:2 + 2 * n]]
    at = 2 + 2 * n
    for _ in range(q):
        l, r, j, s = map(int, data[at:at + 4])
        at += 4
        total = 0
        for i in range(l - 1, r):
            total += w[i] * (p[i] if s == 1 else 100 - p[i])
        if total == 0:
            print(-1)
        else:
            f = Fraction(w[j - 1] * (p[j - 1] if s == 1 else 100 - p[j - 1]), total)
            print(f.numerator, f.denominator)


main()
