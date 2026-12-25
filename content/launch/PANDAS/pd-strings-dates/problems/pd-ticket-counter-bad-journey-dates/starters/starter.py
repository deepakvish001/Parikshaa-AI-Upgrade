import sys
import pandas as pd


def check_dates(entries):
    # TODO: your code here
    return 0, []


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        entries = pd.Series(data[pos:pos + k], dtype="str")
        pos += k
        bad, good = check_dates(entries)
        print(bad, " ".join(good) if good else "NONE")


main()
