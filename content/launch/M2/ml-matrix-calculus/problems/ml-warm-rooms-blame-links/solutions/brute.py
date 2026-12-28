import sys


def solve(A, b):
    n = len(b)
    M = [row[:] + [v] for row, v in zip(A, b)]
    for i in range(n):
        top = max(range(i, n), key=lambda r: abs(M[r][i]))
        M[i], M[top] = M[top], M[i]
        for r in range(n):
            if r != i:
                f = M[r][i] / M[i][i]
                for q in range(i, n + 1):
                    M[r][q] -= f * M[i][q]
    return [M[i][n] / M[i][i] for i in range(n)]


def score_and_slopes(A, B, C):
    n, m = len(A), len(B)
    total = 0.0
    GA = [[0.0] * n for _ in range(n)]
    GB = [[0.0] * n for _ in range(m)]
    for k in range(m):
        x = solve(A, B[k])
        total += sum(p * q for p, q in zip(C[k], x))
        for i in range(n):
            for j in range(n):
                push = [0.0] * n
                push[i] = -x[j]
                GA[i][j] += sum(p * q for p, q in zip(C[k], solve(A, push)))
            push = [0.0] * n
            push[i] = 1.0
            GB[k][i] = sum(p * q for p, q in zip(C[k], solve(A, push)))
    return total, GA, GB


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        A = table(n, n)
        B = table(m, n)
        total, GA, GB = score_and_slopes(A, B, table(m, n))
        print("%.9f" % total)
        for row in GA + GB:
            print(" ".join("%.9f" % v for v in row))


main()
