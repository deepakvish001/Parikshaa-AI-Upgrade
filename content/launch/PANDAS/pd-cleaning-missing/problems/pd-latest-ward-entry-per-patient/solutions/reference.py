import sys
import pandas as pd


def latest_entries(df):
    return df.drop_duplicates(subset="pid", keep="last")


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        cells = data[pos:pos + 2 * n]
        pos += 2 * n
        df = pd.DataFrame({"pid": [int(x) for x in cells[0::2]], "ward": cells[1::2]})
        res = latest_entries(df)
        print(" ".join(f"{p}:{w}" for p, w in zip(res["pid"], res["ward"])))


main()
