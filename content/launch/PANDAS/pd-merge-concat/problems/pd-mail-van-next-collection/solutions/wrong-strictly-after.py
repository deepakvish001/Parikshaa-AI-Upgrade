import sys

import pandas as pd


def next_van(letters, vans, limit):
    left = letters.assign(pos=range(len(letters))).sort_values("time")
    right = vans.rename(columns={"time": "arrives"}).sort_values("arrives")
    joined = pd.merge_asof(
        left, right, left_on="time", right_on="arrives", by="office",
        direction="forward", tolerance=limit, allow_exact_matches=False,
    )
    joined = joined.sort_values("pos")
    joined["wait"] = (joined["arrives"] - joined["time"]).fillna(-1).astype("int64")
    joined["van"] = joined["van"].fillna(-1).astype("int64")
    return joined[["letter", "van", "wait"]]


def main():
    data = iter(sys.stdin.read().split())
    out = []
    for _ in range(int(next(data))):
        l, v, limit = int(next(data)), int(next(data)), int(next(data))
        a = [(next(data), next(data), next(data)) for _ in range(l)]
        b = [(next(data), next(data), next(data)) for _ in range(v)]
        letters = pd.DataFrame({
            "letter": pd.Series([int(x[0]) for x in a], dtype="int64"),
            "office": pd.Series([x[1] for x in a], dtype="str"),
            "time": pd.Series([int(x[2]) for x in a], dtype="int64"),
        })
        vans = pd.DataFrame({
            "van": pd.Series([int(x[0]) for x in b], dtype="int64"),
            "office": pd.Series([x[1] for x in b], dtype="str"),
            "time": pd.Series([int(x[2]) for x in b], dtype="int64"),
        })
        res = next_van(letters, vans, limit)
        for row in res[["letter", "van", "wait"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
    print("\n".join(out))


main()
