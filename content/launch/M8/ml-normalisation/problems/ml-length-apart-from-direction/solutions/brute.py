import sys
import math


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, columns):
        return [[float(next(data)) for _ in range(columns)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, k, d = int(next(data)), int(next(data)), int(next(data))
        g = table(1, k)[0]
        v, X, dY = table(k, d), table(n, d), table(n, k)
        long = [math.sqrt(math.fsum(a * a for a in row)) for row in v]
        for x in X:
            print(" ".join("%.7f" % (g[i] / long[i] * math.fsum(a * b for a, b in zip(x, v[i]))) for i in range(k)))
        for_g, for_v = [], []
        for i in range(k):
            slope = [math.fsum(dY[r][i] * X[r][j] for r in range(n)) for j in range(d)]
            for_g.append(math.fsum(slope[j] * v[i][j] / long[i] for j in range(d)))
            row = []
            for c in range(d):
                parts = [-slope[j] * g[i] * v[i][j] * v[i][c] / long[i] ** 3 for j in range(d)]
                parts.append(slope[c] * g[i] / long[i])
                row.append(math.fsum(parts))
            for_v.append(row)
        for row in [for_g] + for_v:
            print(" ".join("%.7f" % a for a in row))


main()
