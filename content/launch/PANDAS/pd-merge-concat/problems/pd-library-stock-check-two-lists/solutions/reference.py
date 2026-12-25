import sys

import pandas as pd


def stock_check(register, shelf):
    both = register.merge(shelf, on="book_id", how="outer", suffixes=("_reg", "_sh"), indicator=True)
    status = []
    for side, x, y in zip(both["_merge"].tolist(), both["copies_reg"].tolist(), both["copies_sh"].tolist()):
        if side == "left_only":
            status.append("MISSING")
        elif side == "right_only":
            status.append("EXTRA")
        else:
            status.append("OK" if x == y else "DIFF")
    out = pd.DataFrame({
        "book_id": both["book_id"],
        "status": pd.Series(status, index=both.index, dtype="str"),
        "register": both["copies_reg"].fillna(0).astype("int64"),
        "shelf": both["copies_sh"].fillna(0).astype("int64"),
    })
    return out.sort_values("book_id")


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
