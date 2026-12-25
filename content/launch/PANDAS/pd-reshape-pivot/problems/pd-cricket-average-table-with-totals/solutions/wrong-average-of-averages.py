import sys
import pandas as pd


def average_table(innings):
    table = innings.pivot_table(index="player", columns="ground", values="runs", aggfunc="mean")
    table["Total"] = table.mean(axis=1)
    table.loc["Total"] = table.mean(axis=0)
    return table


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        players, grounds, runs = [], [], []
        for _ in range(n):
            players.append(next(d))
            grounds.append(next(d))
            runs.append(int(next(d)))
        out = average_table(pd.DataFrame({"player": players, "ground": grounds, "runs": runs}))
        print("player", *out.columns)
        for name, row in zip(out.index, out.to_numpy(dtype=float).tolist()):
            print(name, *["-" if v != v else "%.2f" % v for v in row])


main()
