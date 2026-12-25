import sys

import pandas as pd


def unmatched_letters(booked, receipts):
    # TODO: return the two frames pending, strays
    pass


def main():
    data = iter(sys.stdin.read().split())
    out = []
    for _ in range(int(next(data))):
        b, r = int(next(data)), int(next(data))
        a = [(next(data), next(data), next(data)) for _ in range(b)]
        c = [(next(data), next(data)) for _ in range(r)]
        booked = pd.DataFrame({
            "office": pd.Series([x[0] for x in a], dtype="str"),
            "number": pd.Series([int(x[1]) for x in a], dtype="int64"),
            "sender": pd.Series([x[2] for x in a], dtype="str"),
        })
        receipts = pd.DataFrame({
            "office": pd.Series([x[0] for x in c], dtype="str"),
            "number": pd.Series([int(x[1]) for x in c], dtype="int64"),
        })
        pending, strays = unmatched_letters(booked, receipts)
        out.append(str(len(pending)))
        for row in pending[["office", "number", "sender"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
        out.append(str(len(strays)))
        for row in strays[["office", "number"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
    print("\n".join(out))


main()
