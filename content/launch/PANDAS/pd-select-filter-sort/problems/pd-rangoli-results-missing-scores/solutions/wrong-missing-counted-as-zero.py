import sys
import pandas as pd


def board_order(entries):
    return entries.fillna({"score": 0}).sort_values(
        ["score", "minutes", "eid"],
        ascending=[False, True, True],
        na_position="first",
    )


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        block = data[pos:pos + 3 * n]
        pos += 3 * n
        entries = pd.DataFrame({
            "eid": [int(x) for x in block[0::3]],
            "score": pd.Series([None if x == "?" else float(x) for x in block[1::3]], dtype="float64"),
            "minutes": [int(x) for x in block[2::3]],
        })
        board = board_order(entries)
        print(" ".join(
            "%d:%s" % (e, "NaN" if pd.isna(s) else int(s))
            for e, s in zip(board["eid"].tolist(), board["score"].tolist())
        ))


main()
