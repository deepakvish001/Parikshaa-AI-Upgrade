import sys

import pandas as pd


def fill_slips(slips, books):
    found = len(slips.merge(books, on="book_id", how="inner"))
    full = slips.merge(books, on="book_id", how="left")
    full["title"] = full["title"].fillna("UNKNOWN")
    full["shelf"] = full["shelf"].fillna(-1).astype("int64")
    full = full.sort_values("book_id", kind="stable")
    return found, full[["slip", "title", "shelf"]]


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        m, b = int(d[p]), int(d[p + 1])
        p += 2
        s = d[p:p + 2 * m]
        p += 2 * m
        c = d[p:p + 3 * b]
        p += 3 * b
        slips = pd.DataFrame({
            "slip": pd.Series([int(x) for x in s[0::2]], dtype="int64"),
            "book_id": pd.Series([int(x) for x in s[1::2]], dtype="int64"),
        })
        books = pd.DataFrame({
            "book_id": pd.Series([int(x) for x in c[0::3]], dtype="int64"),
            "title": pd.Series(c[1::3], dtype="str"),
            "shelf": pd.Series([int(x) for x in c[2::3]], dtype="int64"),
        })
        found, report = fill_slips(slips, books)
        print(found)
        for slip, title, shelf in zip(report["slip"].tolist(), report["title"].tolist(), report["shelf"].tolist()):
            print(slip, title, shelf)


main()
