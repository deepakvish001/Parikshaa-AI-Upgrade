import sys
import pandas as pd


def total_weight(weights):
    # TODO: your code here
    pass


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
