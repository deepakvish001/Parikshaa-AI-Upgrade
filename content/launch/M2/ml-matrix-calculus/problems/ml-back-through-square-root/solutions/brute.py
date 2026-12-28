import sys


def speeds(A, D):
    n = len(A)
    L = [[0.0] * n for _ in range(n)]
    K = [[0.0] * n for _ in range(n)]
    for j in range(n):
        for i in range(j, n):
            v, dv = A[i][j], D[i][j]
            for q in range(j):
                v -= L[i][q] * L[j][q]
                dv -= K[i][q] * L[j][q] + L[i][q] * K[j][q]
            if i == j:
                L[j][j] = v ** 0.5
                K[j][j] = dv / (2 * L[j][j])
            else:
                L[i][j] = v / L[j][j]
                K[i][j] = (dv - L[i][j] * K[j][j]) / L[j][j]
    return L, K


def value_and_slope(A, W):
    n = len(A)
    S = [[0.0] * n for _ in range(n)]
    value = 0.0
    for a in range(n):
        for b in range(a + 1):
            D = [[0.0] * n for _ in range(n)]
            D[a][b] = D[b][a] = 1.0
            L, K = speeds(A, D)
            value = sum(W[i][j] * L[i][j] for i in range(n) for j in range(i + 1))
            move = sum(W[i][j] * K[i][j] for i in range(n) for j in range(i + 1))
            S[a][b] = S[b][a] = move if a == b else move / 2
    return value, S


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = table(n, n)
        value, S = value_and_slope(A, table(n, n))
        print("%.9f" % value)
        for row in S:
            print(" ".join("%.9f" % v for v in row))


main()
