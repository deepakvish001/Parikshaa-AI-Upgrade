import sys
import pandas as pd


def tight_bowlers(df, B, k):
    table = df.groupby(["team", "bowler"], as_index=False).agg(
        matches=("match", "nunique"),
        balls=("balls", "sum"),
        runs=("runs", "sum"),
    )
    table = table[table["balls"] >= B]
    team = table.groupby("team")[["balls", "runs"]].transform("sum")
    cheaper = table["runs"] * team["balls"] < team["runs"] * table["balls"]
    table = table[cheaper & (table["balls"] >= B)]
    table = table.assign(economy=6 * table["runs"] / table["balls"])
    table = table.sort_values(["team", "economy", "bowler"])
    return table.groupby("team").head(k)


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, B, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        part = data[pos:pos + 5 * n]
        pos += 5 * n
        df = pd.DataFrame({
            "match": [int(x) for x in part[0::5]],
            "team": part[1::5],
            "bowler": part[2::5],
            "balls": [int(x) for x in part[3::5]],
            "runs": [int(x) for x in part[4::5]],
        })
        result = tight_bowlers(df, B, k)[["team", "bowler", "matches", "balls", "runs", "economy"]]
        for team, name, matches, balls, runs, economy in result.itertuples(index=False):
            out.append(f"{team} {name} {int(matches)} {int(balls)} {int(runs)} {economy:.2f}")
        if len(result) == 0:
            out.append("NONE")
    print("\n".join(out))


main()
