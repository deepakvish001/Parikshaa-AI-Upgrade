import sys
import pandas as pd


def star_batters(df, T, k):
    players = df.groupby(["season", "team", "player"], as_index=False)["runs"].sum()
    players["total"] = players.groupby(["season", "team"])["runs"].transform("sum")
    players = players[players["total"] >= T]
    players = players.sort_values(["season", "team", "runs", "player"], ascending=[True, True, False, True])
    best = players.groupby(["season", "team"]).head(k)
    chosen = best.groupby(["season", "team"])["runs"].transform("sum")
    return best.assign(share=100 * best["runs"] / chosen.where(chosen > 0, 1))


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, T, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        part = data[pos:pos + 4 * n]
        pos += 4 * n
        df = pd.DataFrame({
            "season": [int(x) for x in part[0::4]],
            "team": part[1::4],
            "player": part[2::4],
            "runs": [int(x) for x in part[3::4]],
        })
        result = star_batters(df, T, k)[["season", "team", "player", "runs", "share"]]
        for season, team, player, runs, share in result.itertuples(index=False):
            out.append(f"{int(season)} {team} {player} {int(runs)} {share:.2f}")
        if len(result) == 0:
            out.append("NONE")
    print("\n".join(out))


main()
