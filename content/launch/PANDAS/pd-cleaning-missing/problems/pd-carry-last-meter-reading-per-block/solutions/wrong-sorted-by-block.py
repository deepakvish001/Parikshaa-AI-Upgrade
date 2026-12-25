import sys
import pandas as pd


def fill_readings(df):
    ordered = df.sort_values("block", kind="stable")
    return ordered.groupby("block")["reading"].ffill().tolist()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        cells = data[at:at + 2 * n]
        at += 2 * n
        df = pd.DataFrame({
            "block": pd.Series(cells[0::2], dtype="str"),
            "reading": pd.Series([None if x == "-" else int(x) for x in cells[1::2]], dtype="float64"),
        })
        out = ["NaN" if pd.isna(v) else str(int(v)) for v in fill_readings(df)]
        print(len(out), *out)


main()
