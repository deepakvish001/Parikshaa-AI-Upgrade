import sys
from io import StringIO

import pandas as pd


def first_look(df, k):
    # TODO: return (rows, columns), the list of words, the first k rows
    return (0, 0), [], df.head(0)


def show(value):
    return "%.2f" % value if isinstance(value, float) else str(value)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, k = map(int, lines[at].split())
        text = "\n".join(lines[at + 1:at + 2 + n]) + "\n"
        at += 2 + n
        shape, kinds, top = first_look(pd.read_csv(StringIO(text)), k)
        print(shape[0], shape[1])
        print(" ".join(kinds))
        for row in top.itertuples(index=False, name=None):
            print(" ".join(show(v) for v in row))


main()
