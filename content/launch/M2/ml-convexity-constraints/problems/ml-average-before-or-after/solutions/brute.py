import sys
from decimal import Decimal, getcontext


def row_gaps(x, w):
    total = sum(w)
    mean = sum(a * b for a, b in zip(x, w)) / total
    squares = sum(a * a * b for a, b in zip(x, w)) / total
    powers = sum(a.exp() * b for a, b in zip(x, w)) / total
    logs = sum(a.ln() * b for a, b in zip(x, w)) / total
    return squares - mean * mean, powers.ln() - mean, mean.ln() - logs


def main():
    getcontext().prec = 60
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = [Decimal(v) for v in data[at:at + d]]
        at += d
        for _ in range(n):
            x = [Decimal(v) for v in data[at:at + d]]
            at += d
            print(" ".join("%.9f" % float(g) for g in row_gaps(x, w)))


main()
