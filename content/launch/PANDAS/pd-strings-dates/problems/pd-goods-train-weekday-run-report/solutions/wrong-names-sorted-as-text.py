import sys
import pandas as pd


def weekday_report(df):
    start = pd.to_datetime(df["left"], format="%Y-%m-%d %H:%M")
    end = pd.to_datetime(df["reached"], format="%Y-%m-%d %H:%M")
    minutes = (end - start).dt.total_seconds() // 60
    runs = pd.DataFrame({"day": start.dt.day_name().str[:3], "minutes": minutes})
    table = runs.groupby("day")["minutes"].agg(["size", "max"])
    names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    return [(day, int(size), int(longest)) for day, size, longest in table.itertuples()]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        lefts = []
        reached = []
        for _ in range(k):
            lefts.append(data[pos] + " " + data[pos + 1])
            reached.append(data[pos + 2] + " " + data[pos + 3])
            pos += 4
        df = pd.DataFrame({"left": pd.Series(lefts, dtype="str"), "reached": pd.Series(reached, dtype="str")})
        parts = [f"{day}={runs}/{longest}" for day, runs, longest in weekday_report(df)]
        print(" ".join(parts) if parts else "NONE")


main()
