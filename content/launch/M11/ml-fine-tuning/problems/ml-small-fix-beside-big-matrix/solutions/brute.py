import sys
from fractions import Fraction


def rank_of(rows):
    rows = [[Fraction(x) for x in row] for row in rows]
    rank = 0
    for c in range(len(rows[0])):
        at = rank
        while at < len(rows) and rows[at][c] == 0:
            at += 1
        if at == len(rows):
            continue
        rows[rank], rows[at] = rows[at], rows[rank]
        for i in range(rank + 1, len(rows)):
            f = rows[i][c] / rows[rank][c]
            if f != 0:
                rows[i] = [x - f * y for x, y in zip(rows[i], rows[rank])]
        rank += 1
        if rank == len(rows):
            break
    return rank


def small_fix(W, A, B, alpha, X):
    out, wide, r = len(W), len(W[0]), len(A)
    P = [[sum(B[i][k] * A[k][j] for k in range(r)) for j in range(wide)] for i in range(out)]
    M = [[W[i][j] + alpha * P[i][j] / r for j in range(wide)] for i in range(out)]
    Y = [[sum(M[i][j] * x[j] for j in range(wide)) for i in range(out)] for x in X]
    return Y, M, r * wide + out * r, rank_of(P)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns, kind):
        nonlocal at
        got = []
        for _ in range(rows):
            got.append([kind(x) for x in data[at:at + columns]])
            at += columns
        return got

    for _ in range(int(data[0])):
        out, wide, r, n, alpha = (int(x) for x in data[at:at + 5])
        at += 5
        W = table(out, wide, float)
        A = table(r, wide, int)
        B = table(out, r, int)
        X = table(n, wide, float)
        Y, M, trained, rank = small_fix(W, A, B, alpha, X)
        print(trained, rank)
        for row in Y + M:
            print(" ".join("%.6f" % v for v in row))


main()
