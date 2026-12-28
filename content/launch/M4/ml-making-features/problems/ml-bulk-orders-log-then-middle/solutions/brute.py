import sys
import math


def squeeze(x):
    return math.log(1 + x) if x >= 0 else -math.log(1 - x)


def quantile(row, p):
    spot = p * (len(row) - 1)
    low = int(spot)
    if low + 1 >= len(row):
        return row[low]
    return row[low] + (row[low + 1] - row[low]) * (spot - low)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(n + m):
            rows.append([int(x) for x in data[at:at + d]])
            at += d
        answer = [[0.0] * d for _ in range(m)]
        for j in range(d):
            old = sorted(squeeze(rows[i][j]) for i in range(n))
            middle = quantile(old, 0.5)
            width = quantile(old, 0.75) - quantile(old, 0.25)
            if width == 0:
                width = 1
            for i in range(m):
                answer[i][j] = (squeeze(rows[n + i][j]) - middle) / width
        for row in answer:
            print(" ".join("%.6f" % v for v in row))


main()
