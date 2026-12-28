import sys
from fractions import Fraction


def read_back(area, shown, m):
    n = len(area)
    rows = []
    for i in range(n):
        size = area.count(area[i])
        row = [Fraction(m, n) + (1 if j != i and area[j] == area[i] else 0) for j in range(n)]
        rows.append(row + [shown[i] * (size - 1 + m)])
    pivots, top = [], 0
    for col in range(n):
        found = next((r for r in range(top, n) if rows[r][col] != 0), None)
        if found is None:
            continue
        rows[top], rows[found] = rows[found], rows[top]
        lead = rows[top][col]
        rows[top] = [v / lead for v in rows[top]]
        for r in range(n):
            if r != top and rows[r][col] != 0:
                f = rows[r][col]
                rows[r] = [a - f * b for a, b in zip(rows[r], rows[top])]
        pivots.append(col)
        top += 1
    answer = [None] * n
    for r, col in enumerate(pivots):
        if all(rows[r][j] == 0 for j in range(n) if j != col):
            answer[col] = rows[r][n]
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        area = data[at:at + n]
        at += n
        shown = [Fraction(w) for w in data[at:at + n]]
        at += n
        print(" ".join("unknown" if v is None else "%.6f" % float(v) for v in read_back(area, shown, m)))


main()
