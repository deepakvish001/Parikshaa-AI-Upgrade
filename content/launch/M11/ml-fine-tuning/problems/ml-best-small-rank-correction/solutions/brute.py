import sys
import math
from fractions import Fraction


def eigenvalues(a):
    size = len(a)
    for _ in range(60):
        off = sum(a[i][j] ** 2 for i in range(size) for j in range(size) if i != j)
        if off <= 1e-26 * (1 + sum(a[i][i] ** 2 for i in range(size))):
            break
        for i in range(size):
            for j in range(i + 1, size):
                if a[i][j] == 0:
                    continue
                angle = 0.5 * math.atan2(2 * a[i][j], a[i][i] - a[j][j])
                c, s = math.cos(angle), math.sin(angle)
                for k in range(size):
                    x, y = a[k][i], a[k][j]
                    a[k][i], a[k][j] = c * x + s * y, c * y - s * x
                for k in range(size):
                    x, y = a[i][k], a[j][k]
                    a[i][k], a[j][k] = c * x + s * y, c * y - s * x
    return sorted((a[i][i] for i in range(size)), reverse=True)


def least_losses(x, y, w0, ranks):
    n, p, q = len(x), len(w0), len(w0[0])
    miss = [[y[i][j] - sum(x[i][k] * w0[k][j] for k in range(p)) for j in range(q)] for i in range(n)]
    basis = []
    for k in range(p):
        column = [Fraction(x[i][k]) for i in range(n)]
        for other, size in basis:
            times = sum(a * b for a, b in zip(column, other)) / size
            column = [a - times * b for a, b in zip(column, other)]
        size = sum(a * a for a in column)
        if size != 0:
            basis.append((column, size))
    table = [[0.0] * q for _ in range(q)]
    for column, size in basis:
        along = [sum(column[i] * miss[i][j] for i in range(n)) for j in range(q)]
        for a in range(q):
            for b in range(q):
                table[a][b] += float(along[a] * along[b] / size)
    whole = sum(v * v for row in miss for v in row)
    values = eigenvalues(table)
    return [max(0.0, whole - sum(values[:r])) / (n * q) for r in ranks]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1

    def take(rows, columns):
        nonlocal at
        out = [data[at + i * columns:at + (i + 1) * columns] for i in range(rows)]
        at += rows * columns
        return out

    for _ in range(data[0]):
        n, p, q, k = take(1, 4)[0]
        x, y, w0 = take(n, p), take(n, q), take(p, q)
        ranks = take(1, k)[0]
        print(" ".join("%.9f" % v for v in least_losses(x, y, w0, ranks)))


main()
