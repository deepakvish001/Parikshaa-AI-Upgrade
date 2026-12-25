import sys

import pandas as pd


def kitchen_list(orders):
    key = orders["std"].astype(str) + " " + orders["section"] + " " + orders["snack"]
    out = orders.assign(key=key).groupby("key", as_index=False).agg(std=("std", "first"), section=("section", "first"), snack=("snack", "first"), plates=("plates", "sum"))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        block = data[at:at + 4 * n]
        at += 4 * n
        orders = pd.DataFrame({
            "std": pd.Series([int(x) for x in block[0::4]], dtype="int64"),
            "section": pd.Series(block[1::4], dtype="str"),
            "snack": pd.Series(block[2::4], dtype="str"),
            "plates": pd.Series([int(x) for x in block[3::4]], dtype="int64"),
        })
        out = kitchen_list(orders)
        print(len(out))
        for row in out[["std", "section", "snack", "plates"]].itertuples(index=False):
            print(*row)


main()
