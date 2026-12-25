import sys

import pandas as pd


def stock_check(register, shelf):
    # TODO: return columns book_id, status, register, shelf
    return register


def frame(part):
    return pd.DataFrame({
        "book_id": pd.Series([int(x) for x in part[0::2]], dtype="int64"),
        "copies": pd.Series([int(x) for x in part[1::2]], dtype="int64"),
    })


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        a, b = int(d[p]), int(d[p + 1])
        p += 2
        register = frame(d[p:p + 2 * a])
        p += 2 * a
        shelf = frame(d[p:p + 2 * b])
        p += 2 * b
        out = stock_check(register, shelf)
        print(len(out))
        cols = [out[c].tolist() for c in ("book_id", "status", "register", "shelf")]
        for row in zip(*cols):
            print(*row)


main()
