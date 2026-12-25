import sys
import pandas as pd


def retention(df, k):
    m = df["date"].str[:4].astype("int64") * 12 + df["date"].str[5:7].astype("int64") - 1
    d = pd.DataFrame({"user": df["user"], "m": m}).drop_duplicates()
    d["first"] = d.groupby("user")["m"].transform("min")
    when = pd.to_datetime(df["date"])
    since = (when - when.groupby(df["user"]).transform("min")).dt.days // 30
    d = pd.DataFrame({"user": df["user"], "first": m.groupby(df["user"]).transform("min"), "offset": since}).drop_duplicates()
    counts = d.groupby(["first", "offset"]).size().unstack(fill_value=0).reindex(columns=range(0, k + 1), fill_value=0)
    size = counts[0]
    share = counts[list(range(1, k + 1))].div(size, axis=0)
    latest = m.max()
    for i in range(1, k + 1):
        share[i] = share[i].mask(share.index + i > latest)
    share.insert(0, "size", size)
    share.insert(0, "month", ["%04d-%02d" % (g // 12, g % 12 + 1) for g in share.index])
    return share.reset_index(drop=True)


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
