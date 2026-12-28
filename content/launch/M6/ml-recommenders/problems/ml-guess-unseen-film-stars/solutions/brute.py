import sys


def solve(A, b):
    n = len(A)
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(A[r][c]))
        A[c], A[p], b[c], b[p] = A[p], A[c], b[p], b[c]
        for r in range(c + 1, n):
            if A[r][c] != 0:
                w = A[r][c] / A[c][c]
                for j in range(c, n):
                    A[r][j] -= w * A[c][j]
                b[r] -= w * b[c]
    x = [0.0] * n
    for r in range(n - 1, -1, -1):
        x[r] = (b[r] - sum(A[r][j] * x[j] for j in range(r + 1, n))) / A[r][r]
    return x


def main():
    data = sys.stdin.read().split()
    members, films, n, q = (int(x) for x in data[1:5])
    at = 6
    cards = []
    for _ in range(n):
        cards.append((int(data[at]), int(data[at + 1]), float(data[at + 2])))
        at += 3
    mean = sum(s for _, _, s in cards) / n
    size = members + films
    A = [[0.5 if i == j else 0.0 for j in range(size)] for i in range(size)]
    b = [0.0] * size
    for u, f, s in cards:
        v = members + f
        A[u][u] += 1
        A[v][v] += 1
        A[u][v] += 1
        A[v][u] += 1
        b[u] += s - mean
        b[v] += s - mean
    x = solve(A, b)
    for _ in range(q):
        guess = mean + x[int(data[at])] + x[members + int(data[at + 1])]
        at += 2
        print("%.4f" % min(5.0, max(1.0, guess)))


main()
