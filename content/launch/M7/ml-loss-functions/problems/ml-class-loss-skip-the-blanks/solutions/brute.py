import sys
from decimal import Decimal, getcontext

getcontext().prec = 60


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, blank = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(n):
            rows.append([Decimal(x) for x in data[at:at + k]])
            at += k
        labels = [int(x) for x in data[at:at + n]]
        at += n
        filled = 0
        for y in labels:
            if y != blank:
                filled += 1
        total, table = Decimal(0), []
        for row, y in zip(rows, labels):
            if y == blank:
                table.append([0.0] * k)
                continue
            powers = [z.exp() for z in row]
            whole = sum(powers)
            total -= (powers[y] / whole).ln()
            table.append([float((powers[j] / whole - (1 if j == y else 0)) / filled) for j in range(k)])
        print("%.8f" % (float(total / filled) if filled else 0.0))
        for row in table:
            print(" ".join("%.8f" % v for v in row))


main()
