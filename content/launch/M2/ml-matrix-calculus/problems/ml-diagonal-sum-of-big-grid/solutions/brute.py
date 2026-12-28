import sys


def trace(A, X, B, C):
    n, p = len(X), len(B)
    total = 0.0
    for r in range(len(A)):
        left = [sum(A[r][i] * X[i][a] for i in range(n)) for a in range(p)]
        right = [sum(X[j][c] * C[j][r] for j in range(n)) for c in range(p)]
        for a in range(p):
            for c in range(p):
                total += left[a] * B[a][c] * right[c]
    return total


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        m, n, p = (int(v) for v in data[at:at + 3])
        at += 3
        A, X, B, C = table(m, n), table(n, p), table(p, p), table(n, m)
        print("%.9f" % trace(A, X, B, C))
        for i in range(n):
            row = []
            for j in range(p):
                keep = X[i][j]
                X[i][j] = keep + 1
                up = trace(A, X, B, C)
                X[i][j] = keep - 1
                down = trace(A, X, B, C)
                X[i][j] = keep
                row.append((up - down) / 2)
            print(" ".join("%.9f" % v for v in row))


main()
