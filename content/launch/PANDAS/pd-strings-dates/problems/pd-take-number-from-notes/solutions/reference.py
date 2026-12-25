import sys

import pandas as pd


def take_report(names):
    s = pd.Series(names, dtype="str")
    found = s.str.extract(r"TK(\d+)", expand=False)
    missing = int(found.isna().sum())
    takes = found.dropna().astype(int)
    best = int(takes.max()) if len(takes) else None
    return best, missing


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        names = lines[pos].split()[1:]
        pos += 1
        best, missing = take_report(names)
        print("NaN" if best is None else best, missing)


main()
