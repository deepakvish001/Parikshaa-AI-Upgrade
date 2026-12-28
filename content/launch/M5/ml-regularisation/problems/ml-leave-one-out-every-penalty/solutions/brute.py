import sys


def solve(A, b):
    n = len(b)
    M = [A[i][:] + [b[i]] for i in range(n)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(c + 1, n):
            f = M[r][c] / M[c][c]
            for q in range(c, n + 1):
                M[r][q] -= f * M[c][q]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][q] * x[q] for q in range(i + 1, n))) / M[i][i]
    return x


def leave_one_out(X, y, lams):
    n, size = len(X), len(X[0]) + 1
    # the base is the weight of a clue that is always 1
    rows = [[1.0] + row for row in X]
    out = []
    for lam in lams:
        misses = []
        for i in range(n):
            rest = [j for j in range(n) if j != i]
            A = [[sum(rows[j][p] * rows[j][q] for j in rest) for q in range(size)] for p in range(size)]
            for p in range(1, size):
                A[p][p] += lam
            w = solve(A, [sum(rows[j][p] * y[j] for j in rest) for p in range(size)])
            misses.append(y[i] - sum(a * b for a, b in zip(rows[i], w)))
        out.append((sum(m * m for m in misses) / n, max(abs(m) for m in misses)))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, L = (int(v) for v in data[at:at + 3])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        lams = [float(v) for v in data[at:at + L]]
        at += L
        for mean, worst in leave_one_out(X, y, lams):
            print("%.9f %.9f" % (mean, worst))


main()
