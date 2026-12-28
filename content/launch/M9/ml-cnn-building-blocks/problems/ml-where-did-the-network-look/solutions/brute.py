import sys
from decimal import Decimal, getcontext
from fractions import Fraction


def finish(table, height, width):
    h, w = len(table), len(table[0])
    table = [[max(v, 0 * v) for v in row] for row in table]
    big = []
    for Y in range(height):
        y = min(max(Fraction(2 * Y + 1, 2) * h / height - Fraction(1, 2), Fraction(0)), Fraction(h - 1))
        top = int(y)
        low, fy = min(top + 1, h - 1), float(y - top)
        row = []
        for X in range(width):
            x = min(max(Fraction(2 * X + 1, 2) * w / width - Fraction(1, 2), Fraction(0)), Fraction(w - 1))
            left = int(x)
            right, fx = min(left + 1, w - 1), float(x - left)
            upper = table[top][left] * (1 - fx) + table[top][right] * fx
            lower = table[low][left] * (1 - fx) + table[low][right] * fx
            row.append(upper * (1 - fy) + lower * fy)
        big.append(row)
    most = max(max(row) for row in big)
    return [[v / most if most > 0 else 0.0 for v in row] for row in big]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        K, h, w, M, c, height, width = (int(next(data)) for _ in range(7))
        A = [[[int(next(data)) for _ in range(w)] for _ in range(h)] for _ in range(K)]
        W = [[int(next(data)) for _ in range(K)] for _ in range(M)]
        b = [int(next(data)) for _ in range(M)]
        z = [sum(map(sum, channel)) for channel in A]
        s = [Fraction(sum(W[m][k] * z[k] for k in range(K)), h * w) + b[m] for m in range(M)]
        getcontext().prec = 60 + int(max(s) - min(s))
        power = [(Decimal((v - max(s)).numerator) / Decimal((v - max(s)).denominator)).exp() for v in s]
        total = sum(power)
        p = [v / total for v in power]
        a = []
        for k in range(K):
            slope = W[c][k] - sum(p[m] * W[m][k] for m in range(M))
            a.append(slope / (h * w))
        first = [[float(sum(W[c][k] * A[k][i][j] for k in range(K))) for j in range(w)] for i in range(h)]
        second = [[sum(a[k] * A[k][i][j] for k in range(K)) for j in range(w)] for i in range(h)]
        size = max(abs(v) for row in second for v in row)
        small = Decimal(10) ** (-int(max(s) - min(s)) - 30)
        second = [[float(v / size) if size > small else 0.0 for v in row] for row in second]
        P, Q = finish(first, height, width), finish(second, height, width)
        both = [(u, v) for one, two in zip(P, Q) for u, v in zip(one, two)]
        most = sum(max(pair) for pair in both)
        print("%.8f" % (sum(min(pair) for pair in both) / most if most > 0 else 1.0))
        for table in (P, Q):
            for row in table:
                print(" ".join("%.8f" % v for v in row))


main()
