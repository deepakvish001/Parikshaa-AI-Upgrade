import sys
import cmath


def mark(X, y, X2, y2, k):
    n, d = len(X), len(k)
    A = [row + [1.0] for row in X]
    M = [[sum(r[a] * r[b] for r in A) / n for b in range(d + 1)] for a in range(d + 1)]
    for a in range(d + 1):
        if a < d:
            M[a][a] += cmath.exp(k[a])
        M[a].append(sum(r[a] * v for r, v in zip(A, y)) / n)
    for c in range(d + 1):
        p = max(range(c, d + 1), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(d + 1):
            if r != c:
                f = M[r][c] / M[c][c]
                M[r] = [x - f * z for x, z in zip(M[r], M[c])]
    w = [M[c][d + 1] / M[c][c] for c in range(d + 1)]
    return sum((sum(a * b for a, b in zip(row + [1.0], w)) - v) ** 2 for row, v in zip(X2, y2)) / len(X2)


def dial_slopes(X, y, X2, y2, k):
    tiny = 1e-30
    slopes = []
    for j in range(len(k)):
        turned = [v + (tiny * 1j if i == j else 0) for i, v in enumerate(k)]
        slopes.append((mark(X, y, X2, y2, turned).imag) / tiny)
    return complex(mark(X, y, X2, y2, k)).real, slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(x) for x in data[at:at + 3])
        at += 3
        k = [float(x) for x in data[at:at + d]]
        at += d
        rows = [[float(x) for x in data[at + i * (d + 1):at + (i + 1) * (d + 1)]] for i in range(n + m)]
        at += (n + m) * (d + 1)
        X, y = [r[:-1] for r in rows], [r[-1] for r in rows]
        s, slopes = dial_slopes(X[:n], y[:n], X[n:], y[n:], k)
        print(" ".join("%.6f" % v for v in [s] + slopes))


main()
