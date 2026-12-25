import sys
import pandas as pd


def retention(df, k):
    # TODO: return a DataFrame with columns month, size and 1..k
    return pd.DataFrame({"month": df["date"], "size": 1, **{i: 0.0 for i in range(1, k + 1)}})


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 2 * n]
        pos += 2 * n
        df = pd.DataFrame({"user": part[0::2], "date": part[1::2]})
        res = retention(df, k)
        cols = [res[i].tolist() for i in range(1, k + 1)]
        for r, (month, size) in enumerate(zip(res["month"].tolist(), res["size"].tolist())):
            print(month, int(size), *["NaN" if pd.isna(c[r]) else "%.4f" % c[r] for c in cols])


main()
