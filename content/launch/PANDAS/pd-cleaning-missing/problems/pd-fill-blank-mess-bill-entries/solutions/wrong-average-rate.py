import sys
import pandas as pd


def fill_bill(df, usual):
    mean = df["rate"].mean()
    full = df.fillna({"plates": 0, "rate": usual if pd.isna(mean) else mean})
    return (full["plates"] * full["rate"]).astype(int).tolist()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, usual = int(data[at]), int(data[at + 1])
        at += 2
        cells = data[at:at + 2 * n]
        at += 2 * n
        number = lambda x: None if x == "-" else int(x)
        df = pd.DataFrame({
            "plates": pd.Series([number(x) for x in cells[0::2]], dtype="float64"),
            "rate": pd.Series([number(x) for x in cells[1::2]], dtype="float64"),
        })
        bills = fill_bill(df, usual)
        print(len(bills), *bills)


main()
