import sys
import math


def share(row, j):
    below = 0.0
    for s in row:
        if s - row[j] > 700:
            return 0.0
        below += math.exp(s - row[j])
    return 1 / below


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        for _ in range(n):
            row = [float(x) for x in data[at:at + k]]
            at += k
            shares = [share(row, j) for j in range(k)]
            j = shares.index(max(shares))
            shift = math.log(shares[j]) - row[j]
            print(" ".join("%.9f" % x for x in shares + [shift]))


main()
