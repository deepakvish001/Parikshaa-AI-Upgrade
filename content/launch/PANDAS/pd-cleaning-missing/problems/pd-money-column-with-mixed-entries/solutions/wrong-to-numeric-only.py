import sys
import pandas as pd


def total_amount(col):
    nums = pd.to_numeric(col, errors="coerce")
    return int(nums.sum()), int(nums.isna().sum())


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        cells = [next(data) for _ in range(int(next(data)))]
        col = pd.Series([int(x) if x.isdigit() else x for x in cells], dtype=object)
        print(*total_amount(col))


main()
