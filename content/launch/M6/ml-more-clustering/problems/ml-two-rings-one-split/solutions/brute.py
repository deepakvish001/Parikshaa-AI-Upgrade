import sys
import math


def eigen(table):
    n = len(table)
    a = [row[:] for row in table]
    turn = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for _ in range(50):
        if sum(a[i][j] ** 2 for i in range(n) for j in range(n) if i != j) < 1e-28:
            break
        for p in range(n):
            for q in range(p + 1, n):
                if abs(a[p][q]) < 1e-18:
                    continue
                angle = 0.5 * math.atan2(2 * a[p][q], a[q][q] - a[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for k in range(n):
                    x, y = a[k][p], a[k][q]
                    a[k][p], a[k][q] = c * x - s * y, s * x + c * y
                for k in range(n):
                    x, y = a[p][k], a[q][k]
                    a[p][k], a[q][k] = c * x - s * y, s * x + c * y
                for k in range(n):
                    x, y = turn[k][p], turn[k][q]
                    turn[k][p], turn[k][q] = c * x - s * y, s * x + c * y
    return sorted((a[i][i], [turn[k][i] for k in range(n)]) for i in range(n))


def split_calls(rows, width):
    n = len(rows)
    w = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i != j:
                w[i][j] = math.exp(-sum((p - q) ** 2 for p, q in zip(rows[i], rows[j])) / (2 * width * width))
    d = [sum(r) for r in w]
    table = [[(1.0 if i == j else 0.0) - w[i][j] / math.sqrt(d[i] * d[j]) for j in range(n)] for i in range(n)]
    value, vector = eigen(table)[1]
    labels = [0 if (v > 0) == (vector[0] > 0) else 1 for v in vector]
    cut = sum(w[i][j] for i in range(n) for j in range(n) if labels[i] == 0 and labels[j] == 1)
    price = sum(cut / sum(d[i] for i in range(n) if labels[i] == g) for g in (0, 1))
    return labels, value, price


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, width = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        labels, value, price = split_calls(rows, width)
        print("%.6f %.6f" % (value, price))
        print(" ".join(map(str, labels)))


main()
