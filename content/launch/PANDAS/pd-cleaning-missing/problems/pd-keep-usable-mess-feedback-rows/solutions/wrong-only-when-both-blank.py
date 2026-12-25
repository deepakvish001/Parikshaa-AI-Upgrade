import sys
import pandas as pd


def usable_slips(df):
    return df.dropna(subset=["roll", "rating"], how="all")


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        cells = data[at:at + 3 * n]
        at += 3 * n
        number = lambda x: None if x == "-" else int(x)
        df = pd.DataFrame({
            "slip": pd.Series(range(1, n + 1), dtype="int64"),
            "roll": pd.Series([number(x) for x in cells[0::3]], dtype="float64"),
            "rating": pd.Series([number(x) for x in cells[1::3]], dtype="float64"),
            "comment": pd.Series([None if x == "-" else x for x in cells[2::3]], dtype="str"),
        })
        kept = usable_slips(df)
        print(len(kept), *kept["slip"].tolist())


main()
