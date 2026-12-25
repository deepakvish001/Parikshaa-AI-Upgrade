import sys
import pandas as pd


def weekday_report(df):
    # TODO: your code here
    return []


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
