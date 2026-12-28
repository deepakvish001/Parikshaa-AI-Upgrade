import sys
import math


def share(row, j):
    bottom = 0.0
    for z in row:
        gap = z - row[j]
        if gap > 700:
            return 0.0
        bottom += math.exp(gap)
    return 1.0 / bottom


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        for _ in range(n):
            row = [float(v) for v in data[at:at + c]]
            at += c
            best = 0
            for j in range(c):
                if row[j] > row[best]:
                    best = j
            print(" ".join("%.6f" % share(row, j) for j in range(c)), best)


main()
