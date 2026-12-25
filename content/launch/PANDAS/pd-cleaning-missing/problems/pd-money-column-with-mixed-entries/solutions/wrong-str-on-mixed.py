import sys
import pandas as pd


def total_amount(col):
    text = col.str.replace(",", "", regex=False).str.removeprefix("Rs")
    good = text.str.fullmatch(r"[0-9]+").fillna(False).astype(bool)
    total = int(text[good].astype("int64").sum())
    return total, int((~good).sum())


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        cells = [next(data) for _ in range(int(next(data)))]
        col = pd.Series([int(x) if x.isdigit() else x for x in cells], dtype=object)
        print(*total_amount(col))


main()
