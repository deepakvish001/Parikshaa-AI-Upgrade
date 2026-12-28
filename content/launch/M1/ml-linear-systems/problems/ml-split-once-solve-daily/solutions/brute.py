import sys
from fractions import Fraction

NEAR = Fraction(1, 10 ** 9)


def parts(A):
    n = len(A)
    order = list(range(n))
    low = [[Fraction(0)] * n for _ in range(n)]
    up = [[Fraction(0)] * n for _ in range(n)]
    for c in range(n):
        for i in range(c):
            up[i][c] = A[order[i]][c] - sum(low[i][m] * up[m][c] for m in range(i))
        rest = [A[order[i]][c] - sum(low[i][m] * up[m][c] for m in range(c)) for i in range(c, n)]
        top = max(abs(v) for v in rest)
        p = c + next(i for i, v in enumerate(rest) if abs(v) > top - NEAR)
        order[c], order[p] = order[p], order[c]
        low[c], low[p] = low[p], low[c]
        rest[0], rest[p - c] = rest[p - c], rest[0]
        up[c][c] = rest[0]
        for i in range(c + 1, n):
            low[i][c] = rest[i - c] / rest[0]
    return order, low, up


def one_day(A, b):
    rows = [list(r) + [v] for r, v in zip(A, b)]
    n = len(rows)
    for c in range(n):
        p = next(i for i in range(c, n) if rows[i][c] != 0)
        rows[c], rows[p] = rows[p], rows[c]
        for i in range(n):
            if i != c and rows[i][c] != 0:
                f = rows[i][c] / rows[c][c]
                rows[i] = [v - f * w for v, w in zip(rows[i], rows[c])]
    return [rows[i][n] / rows[i][i] for i in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = [[Fraction(x) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        B = [[Fraction(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        order, low, up = parts(A)
        print(*order)
        for i in range(n):
            print(" ".join("%.6f" % float(low[i][j] if j < i else up[i][j]) for j in range(n)))
        days = [one_day(A, [B[i][d] for i in range(n)]) for d in range(k)]
        for i in range(n):
            print(" ".join("%.6f" % float(days[d][i]) for d in range(k)))


main()
