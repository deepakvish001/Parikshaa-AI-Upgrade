import sys
from fractions import Fraction


def link_in_table(table):
    r, c = len(table), len(table[0])
    total = sum(sum(row) for row in table)
    rows = [i for i in range(r) if any(table[i])]
    cols = [j for j in range(c) if any(row[j] for row in table)]
    if len(rows) == 1 or len(cols) == 1:
        return 0.0, 0, -1, -1, 0.0
    score = Fraction(0)
    best = (Fraction(-1), 0, 0, 1)
    for i in rows:
        for j in cols:
            a = sum(table[i])
            b = sum(row[j] for row in table)
            gap = table[i][j] * total - a * b
            score += Fraction(gap * gap, total * a * b)
            square = Fraction(gap * gap * total, a * b * (total - a) * (total - b))
            if square > best[0]:
                best = (square, i, j, 1 if gap >= 0 else -1)
    return float(score), (len(rows) - 1) * (len(cols) - 1), best[1], best[2], best[3] * float(best[0]) ** 0.5


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        r, c = data[at], data[at + 1]
        at += 2
        table = [data[at + i * c:at + (i + 1) * c] for i in range(r)]
        at += r * c
        print("%.6f %d %d %d %.6f" % link_in_table(table))


main()
