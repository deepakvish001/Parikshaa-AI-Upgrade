import sys
from io import StringIO

import pandas as pd


def read_bill(text):
    df = pd.read_csv(StringIO(text), sep=";")
    df["token"] = df["token"].astype(str).str.zfill(3)
    return df


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        k = int(lines[at])
        text = "\n".join(lines[at + 1:at + 2 + k]) + "\n"
        at += 2 + k
        df = read_bill(text)
        print(len(df), int(df["amount"].sum()))
        print(" ".join(str(x) for x in df["token"]))


main()
