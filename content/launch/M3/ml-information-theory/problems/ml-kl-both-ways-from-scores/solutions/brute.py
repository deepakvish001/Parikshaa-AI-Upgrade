import sys
from decimal import Decimal, getcontext

getcontext().prec = 50


def shares(row):
    powers = [Decimal(x).exp() for x in row]
    total = sum(powers)
    return [x / total for x in powers]


def gap(p, q):
    return sum(a * (a / b).ln() for a, b in zip(p, q))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        rows = [shares(data[at + i * k:at + (i + 1) * k]) for i in range(2 * n)]
        at += 2 * n * k
        for i in range(n):
            print("%.6f %.6f" % (gap(rows[i], rows[n + i]), gap(rows[n + i], rows[i])))


main()
