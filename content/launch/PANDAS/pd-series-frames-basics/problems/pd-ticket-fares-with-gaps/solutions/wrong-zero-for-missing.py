import io
import sys
import pandas as pd


def collect(text):
    df = pd.read_csv(io.StringIO(text), dtype={"route": str})
    df["fare"] = pd.to_numeric(df["fare"], errors="coerce").fillna(0)
    df["amount"] = df["tickets"] * df["fare"]
    return df[["route", "fare", "amount"]]


def show(x):
    return "NaN" if pd.isna(x) else "%.2f" % float(x)


def main():
    data = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        text = "\n".join(data[pos + 1:pos + n + 2]) + "\n"
        pos += n + 2
        out = collect(text)
        for route, fare, amount in zip(out["route"], out["fare"], out["amount"]):
            print(route, show(fare), show(amount))
        print("TOTAL %.2f" % out["amount"].sum())


main()
