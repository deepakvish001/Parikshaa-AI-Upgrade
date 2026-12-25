import sys

import pandas as pd


def counter_summary(orders):
    paid = orders.assign(money=orders["qty"] * orders["price"])
    out = paid.groupby("counter", as_index=False).agg(
        slips=("qty", "size"),
        plates=("qty", "sum"),
        rupees=("money", "sum"),
        biggest=("qty", "max"),
        top=("price", "max"),
    )
    out["rupees"] = out["plates"] * out["top"]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        block = data[at:at + 3 * n]
        at += 3 * n
        orders = pd.DataFrame({
            "counter": pd.Series(block[0::3], dtype="str"),
            "qty": pd.Series([int(x) for x in block[1::3]], dtype="int64"),
            "price": pd.Series([int(x) for x in block[2::3]], dtype="int64"),
        })
        out = counter_summary(orders)
        print(len(out))
        for row in out[["counter", "slips", "plates", "rupees", "biggest"]].itertuples(index=False):
            print(*row)


main()
