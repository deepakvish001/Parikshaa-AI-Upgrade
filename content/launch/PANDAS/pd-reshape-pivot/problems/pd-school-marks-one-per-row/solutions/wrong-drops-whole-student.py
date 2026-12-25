import sys
import numpy as np
import pandas as pd


def long_marks(wide):
    long = wide.dropna().melt(id_vars="name", var_name="subject", value_name="marks")
    long = long.dropna(subset=["marks"])
    return long.sort_values(["name", "subject"])


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        s = int(next(d))
        k = int(next(d))
        subs = [next(d) for _ in range(k)]
        names = []
        cols = [[] for _ in range(k)]
        for _ in range(s):
            names.append(next(d))
            for c in cols:
                v = next(d)
                c.append(np.nan if v == "-" else int(v))
        data = {"name": names}
        data.update(zip(subs, cols))
        out = long_marks(pd.DataFrame(data))
        print(len(out))
        for name, sub, mark in zip(out["name"], out["subject"], out["marks"]):
            print(name, sub, int(mark))


main()
