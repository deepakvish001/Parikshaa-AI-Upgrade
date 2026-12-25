import sys

import pandas as pd


def rating_sheet(tokens):
    out = tokens.groupby("counter", as_index=False).agg(
        served=("stars", "size"),
        rated=("stars", "count"),
        average=("stars", "mean"),
    )
    filled = tokens.fillna({"stars": 0}).groupby("counter")["stars"].mean()
    out["average"] = out["counter"].map(filled)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        block = data[at:at + 2 * n]
        at += 2 * n
        tokens = pd.DataFrame({
            "counter": pd.Series(block[0::2], dtype="str"),
            "stars": pd.Series([float("nan") if x == "-" else float(x) for x in block[1::2]], dtype="float64"),
        })
        out = rating_sheet(tokens)
        print(len(out))
        for row in out[["counter", "served", "rated", "average"]].itertuples(index=False):
            mean = "NaN" if pd.isna(row.average) else "%.2f" % row.average
            print(row.counter, int(row.served), int(row.rated), mean)


main()
