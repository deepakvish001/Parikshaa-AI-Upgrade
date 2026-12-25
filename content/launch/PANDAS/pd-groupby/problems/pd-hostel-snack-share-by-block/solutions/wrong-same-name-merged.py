import sys

import pandas as pd


def block_share(df):
    paid = df.groupby(["block", "student"], as_index=False)["rupees"].sum()
    whole = paid.groupby("student")["rupees"].transform("sum")
    paid["share"] = (paid["rupees"] * 100 / whole).fillna(0.0)
    return paid[["block", "student", "share"]]


def main():
    data = sys.stdin.read().split()
    pos = 1
    lines = []
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({
            "block": part[0::3],
            "student": part[1::3],
            "rupees": [int(x) for x in part[2::3]],
        })
        res = block_share(df)
        for block, student, share in zip(res["block"], res["student"], res["share"]):
            lines.append("%s %s %.2f" % (block, student, share))
    print("\n".join(lines))


main()
