import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        k, d, q = int(next(data)), int(next(data)), int(next(data))
        m, eps = float(next(data)), float(next(data))
        means = [[] for _ in range(d)]
        spreads = [[] for _ in range(d)]
        for i in range(k):
            left = m * (1 - m) ** (k - 1 - i)
            n = int(next(data))
            rows = [[float(next(data)) for _ in range(d)] for _ in range(n)]
            for j in range(d):
                column = [row[j] for row in rows]
                mean = math.fsum(column) / n
                means[j].append(left * mean)
                spreads[j].append(left * math.fsum((v - mean) ** 2 for v in column) / (n - 1))
        start = (1 - m) ** k
        M = [math.fsum(part) for part in means]
        V = [math.fsum(part) + start for part in spreads]
        print(" ".join("%.7f" % v for v in M))
        print(" ".join("%.7f" % v for v in V))
        for _ in range(q):
            row = [float(next(data)) for _ in range(d)]
            print(" ".join("%.7f" % ((v - a) / math.sqrt(b + eps)) for v, a, b in zip(row, M, V)))


main()
