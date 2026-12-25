import sys

import pandas as pd


def zone_report(north, south, stations):
    latest = stations.drop_duplicates(subset="code", keep="last")
    both = pd.concat([north.assign(counter="N"), south.assign(counter="S")], ignore_index=True).drop_duplicates(subset="id")
    src = latest.rename(columns={"code": "src", "zone": "zone_src"})
    dst = latest.rename(columns={"code": "dst", "zone": "zone_dst"})
    full = both.merge(src, on="src", how="left").merge(dst, on="dst", how="left")
    bad = full["zone_src"].isna() | full["zone_dst"].isna()
    rejected = full[bad][["counter", "id"]]
    report = full[~bad].groupby(["zone_src", "zone_dst"], as_index=False).agg(
        bookings=("id", "size"), weight=("weight", "sum")
    )
    return rejected, report


def main():
    data = iter(sys.stdin.read().split())
    out = []
    for _ in range(int(next(data))):
        s, a, b = int(next(data)), int(next(data)), int(next(data))
        reg = [(next(data), next(data)) for _ in range(s)]
        tables = []
        for size in (a, b):
            rows = [(next(data), next(data), next(data), next(data)) for _ in range(size)]
            tables.append(pd.DataFrame({
                "id": pd.Series([int(x[0]) for x in rows], dtype="int64"),
                "src": pd.Series([x[1] for x in rows], dtype="str"),
                "dst": pd.Series([x[2] for x in rows], dtype="str"),
                "weight": pd.Series([int(x[3]) for x in rows], dtype="int64"),
            }))
        stations = pd.DataFrame({
            "code": pd.Series([x[0] for x in reg], dtype="str"),
            "zone": pd.Series([x[1] for x in reg], dtype="str"),
        })
        rejected, report = zone_report(tables[0], tables[1], stations)
        out.append(str(len(rejected)))
        for row in rejected[["counter", "id"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
        out.append(str(len(report)))
        for row in report[["zone_src", "zone_dst", "bookings", "weight"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
    print("\n".join(out))


main()
