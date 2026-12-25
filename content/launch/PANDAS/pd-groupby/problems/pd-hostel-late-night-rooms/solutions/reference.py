import sys

import pandas as pd


def rooms_to_call(df, limit):
    late = df.groupby("room")["late"]
    keep = (late.transform("size") >= 2) & (late.transform("sum") >= limit)
    return df[keep]


def main():
    data = sys.stdin.read().split()
    pos = 1
    lines = []
    for _ in range(int(data[0])):
        n, limit = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({
            "student": part[0::3],
            "room": [int(x) for x in part[1::3]],
            "late": [int(x) for x in part[2::3]],
        })
        res = rooms_to_call(df, limit)
        if len(res) == 0:
            lines.append("none")
        for name, room, late in zip(res["student"], res["room"], res["late"]):
            lines.append(f"{name} {int(room)} {int(late)}")
    print("\n".join(lines))


main()
