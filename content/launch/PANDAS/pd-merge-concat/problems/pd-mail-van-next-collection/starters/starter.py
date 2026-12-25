import sys

import pandas as pd


def next_van(letters, vans, limit):
    # TODO: return columns letter, van, wait in the order of letters
    pass


def main():
    data = iter(sys.stdin.read().split())
    out = []
    for _ in range(int(next(data))):
        l, v, limit = int(next(data)), int(next(data)), int(next(data))
        a = [(next(data), next(data), next(data)) for _ in range(l)]
        b = [(next(data), next(data), next(data)) for _ in range(v)]
        letters = pd.DataFrame({
            "letter": pd.Series([int(x[0]) for x in a], dtype="int64"),
            "office": pd.Series([x[1] for x in a], dtype="str"),
            "time": pd.Series([int(x[2]) for x in a], dtype="int64"),
        })
        vans = pd.DataFrame({
            "van": pd.Series([int(x[0]) for x in b], dtype="int64"),
            "office": pd.Series([x[1] for x in b], dtype="str"),
            "time": pd.Series([int(x[2]) for x in b], dtype="int64"),
        })
        res = next_van(letters, vans, limit)
        for row in res[["letter", "van", "wait"]].itertuples(index=False):
            out.append(" ".join(str(v) for v in row))
    print("\n".join(out))


main()
