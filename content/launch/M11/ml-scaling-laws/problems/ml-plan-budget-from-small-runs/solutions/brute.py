import sys
import math


def solve3(M, v):
    a = [row[:] + [v[i]] for i, row in enumerate(M)]
    for c in range(3):
        piv = max(range(c, 3), key=lambda r: abs(a[r][c]))
        a[c], a[piv] = a[piv], a[c]
        for r in range(3):
            if r != c:
                f = a[r][c] / a[c][c]
                for j in range(c, 4):
                    a[r][j] -= f * a[c][j]
    return [a[i][3] / a[i][i] for i in range(3)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p = int(data[at]), int(data[at + 1])
        alpha, beta = float(data[at + 2]), float(data[at + 3])
        C, U, R, M = [float(x) for x in data[at + 4:at + 8]]
        at += 8
        rows, ys = [], []
        for _ in range(k):
            n, d, l = [float(x) for x in data[at:at + 3]]
            at += 3
            rows.append([1.0, n ** -alpha, d ** -beta])
            ys.append(l)
        scale = [max(abs(r[c]) for r in rows) for c in range(3)]
        X = [[r[c] / scale[c] for c in range(3)] for r in rows]
        G = [[sum(x[i] * x[j] for x in X) for j in range(3)] for i in range(3)]
        h = [sum(x[i] * y for x, y in zip(X, ys)) for i in range(3)]
        w = solve3(G, h)
        coef = [w[c] / scale[c] for c in range(3)]
        err = sum((coef[0] * r[0] + coef[1] * r[1] + coef[2] * r[2] - y) ** 2 for r, y in zip(rows, ys))
        best, best_loss = 0, 0.0
        for j in range(p):
            n, d = float(data[at]), float(data[at + 1])
            at += 2
            if 6 * n * d <= C and d <= R * U and 16 * n <= M:
                loss = coef[0] + coef[1] * n ** -alpha + coef[2] * d ** -beta
                if best == 0 or loss < best_loss:
                    best, best_loss = j + 1, loss
        print("%d %.6f %.6f" % (best, best_loss, math.sqrt(err / k)))


main()
