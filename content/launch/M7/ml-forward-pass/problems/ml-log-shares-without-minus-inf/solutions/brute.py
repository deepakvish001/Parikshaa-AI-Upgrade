import sys
from decimal import Decimal, getcontext

getcontext().prec = 30


def log_row(row):
    powers = [None if s == "-inf" else Decimal(s).exp() for s in row]
    total = sum(p for p in powers if p is not None)
    return [float("-inf") if p is None else float((p / total).ln()) for p in powers]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        table = []
        for _ in range(n):
            table.append(log_row(data[at:at + c]))
            at += c
        y = [int(v) for v in data[at:at + n]]
        at += n
        print("%.6f" % (-sum(row[k] for row, k in zip(table, y)) / n))
        for row in table:
            print(" ".join("%.6f" % v for v in row))


main()
