import sys

import pandas as pd


def study_gap(df):
    hours = df.groupby("room")["hours"]
    out = df.copy()
    out["gap"] = hours.transform("max") - df["hours"]
    out["above"] = df["hours"] > hours.transform("mean")
    return out.sort_values("room", kind="stable")


def main():
    data = sys.stdin.read().split()
    pos = 1
    lines = []
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({
            "student": part[0::3],
            "room": [int(x) for x in part[1::3]],
            "hours": [int(x) for x in part[2::3]],
        })
        res = study_gap(df)
        for name, gap, above in zip(res["student"], res["gap"], res["above"]):
            lines.append(f"{name} {int(gap)} {'YES' if above else 'NO'}")
    print("\n".join(lines))


main()
