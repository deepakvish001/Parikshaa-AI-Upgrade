import sys

import pandas as pd


def wing_winners(df, k):
    ranked = df.sort_values(["wing", "points", "roll"], ascending=[True, False, False])
    return ranked.groupby("wing").head(k)


def main():
    data = sys.stdin.read().split()
    pos = 1
    lines = []
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({
            "wing": part[0::3],
            "roll": [int(x) for x in part[1::3]],
            "points": [int(x) for x in part[2::3]],
        })
        res = wing_winners(df, k)
        for wing, roll, points in zip(res["wing"], res["roll"], res["points"]):
            lines.append(f"{wing} {int(roll)} {int(points)}")
    print("\n".join(lines))


main()
