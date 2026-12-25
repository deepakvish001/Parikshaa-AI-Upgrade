import sys
import pandas as pd


def shop_moves(df):
    by_shop = df.groupby("shop")["amount"]
    previous = df["amount"].shift(1)
    change = df["amount"].diff()
    pct = (df["amount"] / previous - 1) * 100
    total = by_shop.cumsum()
    return pd.DataFrame({"change": change, "pct": pct, "total": total})


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        part = data[pos:pos + 2 * n]
        pos += 2 * n
        df = pd.DataFrame({"shop": part[0::2], "amount": [int(x) for x in part[1::2]]})
        res = shop_moves(df)
        for c, p, s in zip(res["change"].tolist(), res["pct"].tolist(), res["total"].tolist()):
            print("%s %s %d" % ("NaN" if pd.isna(c) else "%d" % c, "NaN" if pd.isna(p) else "%.4f" % p, s))


main()
