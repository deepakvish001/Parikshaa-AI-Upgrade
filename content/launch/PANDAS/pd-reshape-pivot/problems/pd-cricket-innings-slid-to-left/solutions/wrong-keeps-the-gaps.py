import sys
import numpy as np
import pandas as pd


def by_innings(book):
    long = pd.wide_to_long(book, stubnames=["runs", "balls"], i="player", j="match", sep="_")
    long = long.reset_index()
    long["match"] = long["match"].astype(int)
    long = long.sort_values(["player", "match"])
    long["innings"] = long.groupby("player").cumcount() + 1
    long = long.dropna()
    long["score"] = long["runs"].astype(int).astype(str) + "/" + long["balls"].astype(int).astype(str)
    wide = long.pivot(index="player", columns="innings", values="score")
    return wide.reindex(sorted(book["player"]))


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        p = int(next(d))
        m = int(next(d))
        cols = [next(d) for _ in range(2 * m)]
        names = []
        cells = [[] for _ in cols]
        for _ in range(p):
            names.append(next(d))
            for c in cells:
                v = next(d)
                c.append(np.nan if v == "-" else int(v))
        data = {"player": names}
        data.update(zip(cols, cells))
        out = by_innings(pd.DataFrame(data))
        print(len(out), out.shape[1])
        for name, row in zip(out.index, out.to_numpy().tolist()):
            print(name, *["-" if pd.isna(v) else v for v in row])


main()
