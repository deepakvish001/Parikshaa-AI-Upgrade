import sys
import math


def main_direction(rows, d):
    n = len(rows)
    mean = [math.fsum(r[i] for r in rows) / n for i in range(d)]
    a = [[math.fsum((r[i] - mean[i]) * (r[j] - mean[j]) for r in rows) for j in range(d)] for i in range(d)]
    total = sum(a[i][i] for i in range(d))
    if total < 1e-7:
        return 0.0, [0.0] * d, mean
    v = [[float(i == j) for j in range(d)] for i in range(d)]
    for _ in range(60):
        if sum(a[i][j] ** 2 for i in range(d) for j in range(i)) < (1e-15 * total) ** 2:
            break
        for p in range(d):
            for q in range(p + 1, d):
                if a[p][q] == 0:
                    continue
                angle = 0.5 * math.atan2(2 * a[p][q], a[q][q] - a[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for k in range(d):
                    a[k][p], a[k][q] = c * a[k][p] - s * a[k][q], s * a[k][p] + c * a[k][q]
                for k in range(d):
                    a[p][k], a[q][k] = c * a[p][k] - s * a[q][k], s * a[p][k] + c * a[q][k]
                for k in range(d):
                    v[k][p], v[k][q] = c * v[k][p] - s * v[k][q], s * v[k][p] + c * v[k][q]
    best = max(range(d), key=lambda i: a[i][i])
    w = [v[k][best] for k in range(d)]
    top = max(abs(x) for x in w)
    for x in w:
        if abs(x) >= top - 1e-9:
            if x < 0:
                w = [-y for y in w]
            break
    return a[best][best] / total, w, mean


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        d, days = map(int, read().split())
        rows = []
        for _ in range(days):
            for _ in range(int(read())):
                rows.append([float(x) for x in read().split()])
            share, w, mean = main_direction(rows, d)
            print(" ".join("%.6f" % x for x in [share] + w))
        print(" ".join("%.6f" % x for x in mean))


main()
