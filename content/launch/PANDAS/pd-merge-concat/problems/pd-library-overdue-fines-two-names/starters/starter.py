import sys

import pandas as pd


def fines_due(loans, rules):
    # TODO: return columns loan, book, due
    return loans


def frame(part, names):
    width = len(names)
    return pd.DataFrame({
        name: pd.Series([int(x) for x in part[i::width]], dtype="int64") for i, name in enumerate(names)
    })


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        n, m = int(d[p]), int(d[p + 1])
        p += 2
        loans = frame(d[p:p + 4 * n], ["loan", "book", "days", "fee"])
        p += 4 * n
        rules = frame(d[p:p + 3 * m], ["code", "days", "fee"])
        p += 3 * m
        out = fines_due(loans, rules)
        print(len(out))
        for row in zip(out["loan"].tolist(), out["book"].tolist(), out["due"].tolist()):
            print(*row)


main()
