import sys
import pandas as pd


def team_report(df, m):
    table = df.groupby("team", dropna=False, as_index=False).agg(
        picked=("player", "size"),
        batted=("runs", lambda s: int((s > 0).sum())),
        total=("runs", "sum"),
    )
    table["team"] = table["team"].fillna("NOTEAM")
    table = table[table["batted"] >= m]
    return table.sort_values(["total", "team"], ascending=[False, True])


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({
            "team": pd.Series([None if x == "-" else x for x in part[0::3]], dtype="str"),
            "player": part[1::3],
            "runs": [float("nan") if x == "NA" else float(x) for x in part[2::3]],
        })
        result = team_report(df, m)[["team", "picked", "batted", "total"]]
        for team, picked, batted, total in result.itertuples(index=False):
            out.append(f"{team} {int(picked)} {int(batted)} {int(total)}")
        if len(result) == 0:
            out.append("NONE")
    print("\n".join(out))


main()
