import sys
import pandas as pd


def total_weight(weights):
    numbers = pd.to_numeric(weights.str.extract(r"(-?\d+(?:\.\d+)?)", expand=False), errors="coerce")
    return float(numbers.sum()), int(numbers.isna().sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        row = data[at:at + n]
        at += n
        total, bad = total_weight(pd.Series(row, dtype="str"))
        print("%.2f %d" % (total, bad))


main()
