import sys
from io import StringIO

import pandas as pd


def look_up(df, a, b, p, q, x):
    by_token = df.loc[a:b, "name"]
    by_line = df["name"].loc[p:q] if p in df.index and q in df.index else df["name"].iloc[p - 1:q]
    amount = df.loc[x, "amount"]
    return by_token, by_line, amount


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, a, b, p, q, x = map(int, lines[at].split())
        text = "\n".join(lines[at + 1:at + 2 + n]) + "\n"
        at += 2 + n
        df = pd.read_csv(StringIO(text), index_col="token")
        by_token, by_line, amount = look_up(df, a, b, p, q, x)
        print(" ".join(by_token))
        print(" ".join(by_line))
        print(amount)


main()
