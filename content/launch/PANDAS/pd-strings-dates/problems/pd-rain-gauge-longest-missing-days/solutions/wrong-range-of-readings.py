import sys
import pandas as pd


def missing_days(df):
    if df.empty:
        return 0, 0, "NONE"
    days = pd.to_datetime(df["date"], format="%Y-%m-%d")
    covered = days[df["mm"].notna()]
    every = pd.date_range(covered.min(), covered.max(), freq="D") if len(covered) else days.iloc[:0]
    gone = pd.Series(every[~every.isin(covered)])
    if gone.empty:
        return 0, 0, "NONE"
    run = (gone.diff().dt.days != 1).cumsum()
    runs = gone.groupby(run).agg(["size", "first"])
    best = runs["size"].idxmax()
    return len(gone), int(runs.at[best, "size"]), runs.at[best, "first"].strftime("%Y-%m-%d")


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        dates = data[pos:pos + 2 * k:2]
        mm = [float("nan") if x == "-" else float(x) for x in data[pos + 1:pos + 2 * k:2]]
        pos += 2 * k
        df = pd.DataFrame({"date": pd.Series(dates, dtype="str"), "mm": pd.Series(mm, dtype="float64")})
        count, longest, start = missing_days(df)
        print(count, longest, start)


main()
