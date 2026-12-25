import sys

import pandas as pd


def house_bill(orders):
    grouped = orders.assign(who=orders["house"]).groupby("house", as_index=False, dropna=False)
    return grouped.agg(slips=("who", "count"), rupees=("rupees", "sum"))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        block = data[at:at + 2 * n]
        at += 2 * n
        orders = pd.DataFrame({
            "house": pd.Series([None if x == "-" else x for x in block[0::2]], dtype="str"),
            "rupees": pd.Series([int(x) for x in block[1::2]], dtype="int64"),
        })
        out = house_bill(orders)
        print(len(out))
        for row in out[["house", "slips", "rupees"]].itertuples(index=False):
            house = "NaN" if pd.isna(row.house) else row.house
            print(house, int(row.slips), int(row.rupees))


main()
