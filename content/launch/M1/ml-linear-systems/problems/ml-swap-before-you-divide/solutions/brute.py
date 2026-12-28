import sys
from fractions import Fraction


def ink_amounts(A, b):
    rows = [list(r) + [v] for r, v in zip(A, b)]
    n = len(rows)
    for c in range(n):
        p = next(i for i in range(c, n) if rows[i][c] != 0)
        rows[c], rows[p] = rows[p], rows[c]
        d = rows[c][c]
        rows[c] = [v / d for v in rows[c]]
        for i in range(n):
            if i != c and rows[i][c] != 0:
                f = rows[i][c]
                rows[i] = [v - f * w for v, w in zip(rows[i], rows[c])]
    return [r[n] for r in rows]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = [[Fraction(x) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        b = [Fraction(x) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % float(v) for v in ink_amounts(A, b)))


main()
