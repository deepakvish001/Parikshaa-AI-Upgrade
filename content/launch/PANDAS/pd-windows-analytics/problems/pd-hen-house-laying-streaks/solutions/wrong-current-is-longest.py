import sys
import pandas as pd


def laying_streaks(df):
    d = df.sort_values(["hen", "day"])
    laid = d["eggs"] > 0
    fresh = (d["hen"] != d["hen"].shift()) | (d["day"].diff() != 1) | ~laid
    block = fresh.cumsum()
    run = laid.astype("int64").groupby(block).cumsum()
    res = run.groupby(d["hen"]).agg(["max", "last"]).reset_index()
    res.columns = ["hen", "longest", "current"]
    res["current"] = res["longest"].where(res["current"] > 0, 0)
    return res


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({"hen": part[0::3], "day": [int(x) for x in part[1::3]], "eggs": [int(x) for x in part[2::3]]})
        res = laying_streaks(df)
        for h, a, b in zip(res["hen"].tolist(), res["longest"].tolist(), res["current"].tolist()):
            print(h, a, b)


main()
