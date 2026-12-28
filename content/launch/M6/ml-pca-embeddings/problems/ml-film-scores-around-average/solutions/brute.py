import sys


def around_average(rows):
    n, d = len(rows), len(rows[0])
    mean = [sum(r[a] for r in rows) / n for a in range(d)]
    c = [[r[a] - mean[a] for a in range(d)] for r in rows]
    spread = [[0.0] * d for _ in range(d)]
    if n > 1:
        for a in range(d):
            for b in range(d):
                spread[a][b] = sum(c[i][a] * c[i][b] for i in range(n)) / (n - 1)
    return mean, c, spread


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d = data[at], data[at + 1]
        at += 2
        rows = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        mean, c, spread = around_average(rows)
        for row in [mean] + c + spread:
            print(" ".join("%.6f" % v for v in row))


main()
