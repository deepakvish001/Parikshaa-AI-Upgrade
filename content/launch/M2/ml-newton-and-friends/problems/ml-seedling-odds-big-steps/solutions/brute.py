import sys
import math


def solve(H, r):
    d = len(r)
    A = [row[:] + [v] for row, v in zip(H, r)]
    for i in range(d):
        k = max(range(i, d), key=lambda q: abs(A[q][i]))
        A[i], A[k] = A[k], A[i]
        for q in range(i + 1, d):
            m = A[q][i] / A[i][i]
            for c in range(i, d + 1):
                A[q][c] -= m * A[i][c]
    s = [0.0] * d
    for i in range(d - 1, -1, -1):
        s[i] = (A[i][d] - sum(A[i][c] * s[c] for c in range(i + 1, d))) / A[i][i]
    return s


def look(X, y, lam, w):
    d = len(w)
    loss = lam / 2 * sum(v * v for v in w)
    g = [lam * v for v in w]
    H = [[lam if a == b else 0.0 for b in range(d)] for a in range(d)]
    for row, label in zip(X, y):
        z = sum(a * b for a, b in zip(row, w))
        small = math.exp(-abs(z))
        loss += max(z, 0.0) + math.log1p(small) - label * z
        p = 1 / (1 + small) if z >= 0 else small / (1 + small)
        bend = small / (1 + small) ** 2
        for a in range(d):
            g[a] += (p - label) * row[a]
            for b in range(d):
                H[a][b] += bend * row[a] * row[b]
    return loss, g, H


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        y = [int(v) for v in data[at:at + n]]
        at += n
        w = [0.0] * d
        losses = []
        for _ in range(steps):
            loss, g, H = look(X, y, lam, w)
            losses.append(loss)
            w = [a - b for a, b in zip(w, solve(H, g))]
        losses.append(look(X, y, lam, w)[0])
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%.9f" % v for v in losses))


main()
