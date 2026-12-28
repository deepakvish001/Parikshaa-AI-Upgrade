import sys
import math


def det(M):
    if not M:
        return 1.0
    total = 0.0
    for j in range(len(M)):
        small = [row[:j] + row[j + 1:] for row in M[1:]]
        total += (-1) ** j * M[0][j] * det(small)
    return total


def fit_and_slope(X, mu, S):
    n, d = len(X), len(mu)
    whole = det(S)
    inv = [[0.0] * d for _ in range(d)]
    for i in range(d):
        for j in range(d):
            small = [S[r][:j] + S[r][j + 1:] for r in range(d) if r != i]
            inv[j][i] = (-1) ** (i + j) * det(small) / whole
    fit = -0.5 * (d * math.log(2 * math.pi) + math.log(whole))
    G = [[-0.5 * inv[j][i] for j in range(d)] for i in range(d)]
    for x in X:
        z = [x[k] - mu[k] for k in range(d)]
        for a in range(d):
            for b in range(d):
                fit -= 0.5 * z[a] * inv[a][b] * z[b] / n
        for i in range(d):
            for j in range(d):
                left = sum(z[a] * inv[a][i] for a in range(d))
                right = sum(inv[j][b] * z[b] for b in range(d))
                G[i][j] += 0.5 * left * right / n
    return fit, G


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mu = table(1, d)[0]
        X = table(n, d)
        fit, G = fit_and_slope(X, mu, table(d, d))
        print("%.9f" % fit)
        for row in G:
            print(" ".join("%.9f" % v for v in row))


main()
