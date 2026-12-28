import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gamma = [float(v) for v in data[at:at + d]]
        beta = [float(v) for v in data[at + d:at + 2 * d]]
        at += 2 * d
        means, spreads = [], []
        table = [[0.0] * d for _ in range(n)]
        for j in range(d):
            column = [int(data[at + i * d + j]) for i in range(n)]
            total = sum(column)
            # n * n * variance is a whole number: no rounding before the division
            spread = (n * sum(v * v for v in column) - total * total) / (n * n)
            means.append(total / n)
            spreads.append(spread)
            for i in range(n):
                z = (column[i] * n - total) / n / math.sqrt(spread + eps)
                table[i][j] = gamma[j] * z + beta[j]
        at += n * d
        for row in [means, spreads] + table:
            print(" ".join("%.7f" % v for v in row))


main()
