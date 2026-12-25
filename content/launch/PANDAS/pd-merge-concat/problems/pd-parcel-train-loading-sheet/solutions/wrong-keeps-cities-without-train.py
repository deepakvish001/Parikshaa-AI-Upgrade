import sys

import pandas as pd


def loading_sheet(parcels, trains):
    stops = trains.drop_duplicates()
    waiting = parcels.groupby("city", as_index=False).agg(parcels=("parcel", "size"), weight=("weight", "sum"))
    running = stops.groupby("city", as_index=False).agg(trains=("train", "size"))
    sheet = waiting.merge(running, on="city", how="left").fillna({"trains": 0}).astype({"trains": "int64"})
    sheet["lines"] = sheet["parcels"] * sheet["trains"]
    sheet = sheet.sort_values(["lines", "city"], ascending=[False, True])
    return sheet[["city", "parcels", "trains", "lines", "weight"]]


def main():
    data = iter(sys.stdin.read().split())
    out = []
    for _ in range(int(next(data))):
        p, r = int(next(data)), int(next(data))
        a = [(next(data), next(data), next(data)) for _ in range(p)]
        b = [(next(data), next(data)) for _ in range(r)]
        parcels = pd.DataFrame({
            "parcel": pd.Series([int(x[0]) for x in a], dtype="int64"),
            "city": pd.Series([x[1] for x in a], dtype="str"),
            "weight": pd.Series([int(x[2]) for x in a], dtype="int64"),
        })
        trains = pd.DataFrame({
            "train": pd.Series([int(x[0]) for x in b], dtype="int64"),
            "city": pd.Series([x[1] for x in b], dtype="str"),
        })
        res = loading_sheet(parcels, trains)
        out.append(str(len(res)))
        for row in res[["city", "parcels", "trains", "lines", "weight"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
    print("\n".join(out))


main()
