import sys
import pandas as pd


def first_and_last(df):
    day = pd.to_datetime(df["date"], format="%d-%m-%Y")
    rows = df.assign(day=day).sort_values("day", kind="stable")
    groups = rows.groupby("player")
    first = groups.head(1).set_index("player")["runs"]
    last = groups.tail(1).set_index("player")["runs"]
    return pd.DataFrame({"first": first, "last": last}).sort_index().reset_index()


def show(x):
    return "NA" if pd.isna(x) else str(int(x))


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        part = data[pos:pos + 4 * n]
        pos += 4 * n
        df = pd.DataFrame({
            "player": part[0::4],
            "date": part[1::4],
            "match_no": [int(x) for x in part[2::4]],
            "runs": [float("nan") if x == "NA" else float(x) for x in part[3::4]],
        })
        for name, a, b in first_and_last(df)[["player", "first", "last"]].itertuples(index=False):
            out.append(f"{name} {show(a)} {show(b)}")
    print("\n".join(out))


main()
