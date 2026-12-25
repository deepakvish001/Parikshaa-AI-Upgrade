import sys
import pandas as pd


def milk_report(df, k):
    avg = df["litres"].shift(1, fill_value=df["litres"].iloc[0]).rolling(k, min_periods=1).mean()
    best = df["litres"].expanding().max()
    return pd.DataFrame({"avg": avg, "best": best})


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        df = pd.DataFrame({"litres": [int(x) for x in data[pos:pos + n]]})
        pos += n
        res = milk_report(df, k)
        for avg, best in zip(res["avg"].tolist(), res["best"].tolist()):
            print("%.4f %d" % (avg, best))


main()
