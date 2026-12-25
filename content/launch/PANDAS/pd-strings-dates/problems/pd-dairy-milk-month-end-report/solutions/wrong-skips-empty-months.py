import sys
import pandas as pd


def month_report(df):
    if df.empty:
        return []
    days = pd.to_datetime(df["date"], format="%Y-%m-%d")
    table = pd.DataFrame({"day": days, "litres": df["litres"]}).set_index("day", drop=False)
    months = table.groupby(table["day"] + pd.offsets.MonthEnd(0))
    total = months["litres"].sum()
    latest = months["day"].max()
    out = []
    for end, litres, last in zip(total.index, total, latest):
        gap = None if pd.isna(last) else (end - last).days
        out.append((end.strftime("%Y-%m-%d"), int(litres), gap))
    return out


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        dates = data[pos:pos + 2 * k:2]
        litres = [int(x) for x in data[pos + 1:pos + 2 * k:2]]
        pos += 2 * k
        df = pd.DataFrame({"date": pd.Series(dates, dtype="str"), "litres": pd.Series(litres, dtype="int64")})
        rows = month_report(df)
        print(len(rows))
        for end, total, gap in rows:
            print(end, total, "NaN" if gap is None else gap)


main()
