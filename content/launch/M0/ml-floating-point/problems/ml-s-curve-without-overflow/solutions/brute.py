import sys
from decimal import Decimal


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 2
        row = []
        for word in data[at:at + n]:
            row.append("%.6f" % float(1 / (1 + (-Decimal(word)).exp())))
        at += n
        print(" ".join(row))


main()
