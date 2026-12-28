import sys
from fractions import Fraction


def fit(rows, n):
    # the equations of the best weights, solved by elimination; None when they are not fixed
    M = [[sum(r[i] * r[j] for r in rows) for j in range(n + 1)] for i in range(n)]
    for i in range(n):
        p = next((r for r in range(i, n) if M[r][i] != 0), None)
        if p is None:
            return None
        M[i], M[p] = M[p], M[i]
        for r in range(n):
            if r != i and M[r][i] != 0:
                f = M[r][i] / M[i][i]
                M[r] = [a - f * b for a, b in zip(M[r], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(m):
            rows.append([Fraction(v) for v in data[at:at + n + 1]])
            at += n + 1
        for i in range(m):
            c = fit(rows[:i] + rows[i + 1:], n)
            if c is None:
                print("alone")
            else:
                print("%.6f" % float(rows[i][n] - sum(a * w for a, w in zip(rows[i], c))))


main()
