import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    c = [int(x) for x in data[2 + n:2 + 2 * n]]
    left = list(range(-1, n + 1))
    before = {i: i - 1 for i in range(n)}
    after = {i: i + 1 for i in range(n)}
    a, b = sum(s), sum(c)
    for i in sorted(range(n), key=lambda i: s[i] / c[i]):
        x, y = before[i], after[i]
        if y - x > w or (a - s[i]) * b <= a * (b - c[i]):
            continue
        a, b = a - s[i], b - c[i]
        if x >= 0:
            after[x] = y
        if y < n:
            before[y] = x
    f = Fraction(a, b)
    print(f.numerator, f.denominator)


main()
