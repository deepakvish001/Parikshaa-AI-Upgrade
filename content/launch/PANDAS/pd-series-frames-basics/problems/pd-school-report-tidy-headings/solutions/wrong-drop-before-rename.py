import sys
from io import StringIO

import pandas as pd


def tidy(df, renames, drops):
    return df.drop(columns=drops, errors="ignore").rename(columns=renames)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, r, d = map(int, lines[at].split())
        renames = dict(line.split() for line in lines[at + 1:at + 1 + r])
        drops = lines[at + 1 + r].split()
        at += 2 + r
        text = "\n".join(lines[at:at + 1 + n]) + "\n"
        at += 1 + n
        result = tidy(pd.read_csv(StringIO(text)), renames, drops)
        print(",".join(result.columns))
        for row in result.itertuples(index=False, name=None):
            print(" ".join(str(v) for v in row))


main()
