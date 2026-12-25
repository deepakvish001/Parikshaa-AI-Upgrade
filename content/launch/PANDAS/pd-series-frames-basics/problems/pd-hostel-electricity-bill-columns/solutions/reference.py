import sys
from io import StringIO

import pandas as pd


def add_dues(df, rate, fixed):
    return df.assign(
        bill=df["units"] * rate + fixed,
        due=lambda d: (d["bill"] - d["paid"]).clip(lower=0),
    )


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, rate, fixed = map(int, lines[at].split())
        text = "\n".join(lines[at + 1:at + 2 + n]) + "\n"
        at += 2 + n
        df = pd.read_csv(StringIO(text))
        result = add_dues(df, rate, fixed)
        print(",".join(df.columns))
        print(",".join(result.columns))
        for room, bill, due in zip(result["room"], result["bill"], result["due"]):
            print(room, bill, due)


main()
