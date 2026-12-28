import sys
import math
from fractions import Fraction


def det(rows):
    rows = [row[:] for row in rows]
    value = Fraction(1)
    for i in range(len(rows)):
        p = next((k for k in range(i, len(rows)) if rows[k][i] != 0), None)
        if p is None:
            return Fraction(0)
        if p != i:
            rows[i], rows[p] = rows[p], rows[i]
            value = -value
        value *= rows[i][i]
        for k in range(i + 1, len(rows)):
            f = rows[k][i] / rows[i][i]
            for j in range(i, len(rows)):
                rows[k][j] -= f * rows[i][j]
    return value


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = [Fraction(v) for v in data[at:at + d]]
        at += d
        cov = []
        for _ in range(d):
            cov.append([Fraction(v) for v in data[at:at + d]])
            at += d
        whole = det(cov)
        log_whole = math.log(whole.numerator) - math.log(whole.denominator)
        out = []
        for _ in range(n):
            gap = [Fraction(v) - m for v, m in zip(data[at:at + d], mean)]
            at += d
            wide = [row + [g] for row, g in zip(cov, gap)] + [gap + [Fraction(0)]]
            term = float(-det(wide) / whole)
            out.append("%.6f" % (-0.5 * (d * math.log(2 * math.pi) + log_whole + term)))
        print(" ".join(out))


main()
