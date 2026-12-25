import sys
import pandas as pd


def count_blank(plates):
    return int((plates.fillna(0) == 0).sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        row = data[at:at + n]
        at += n
        plates = pd.Series([None if x == "-" else int(x) for x in row], dtype="float64")
        print(count_blank(plates))


main()
