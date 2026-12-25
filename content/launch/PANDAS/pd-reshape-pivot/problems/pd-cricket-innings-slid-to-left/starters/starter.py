import sys
import numpy as np
import pandas as pd


def by_innings(book):
    # TODO: your code here
    return book.set_index("player")


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        p = int(next(d))
        m = int(next(d))
        cols = [next(d) for _ in range(2 * m)]
        names = []
        cells = [[] for _ in cols]
        for _ in range(p):
            names.append(next(d))
            for c in cells:
                v = next(d)
                c.append(np.nan if v == "-" else int(v))
        data = {"player": names}
        data.update(zip(cols, cells))
        out = by_innings(pd.DataFrame(data))
        print(len(out), out.shape[1])
        for name, row in zip(out.index, out.to_numpy().tolist()):
            print(name, *["-" if pd.isna(v) else v for v in row])


main()
