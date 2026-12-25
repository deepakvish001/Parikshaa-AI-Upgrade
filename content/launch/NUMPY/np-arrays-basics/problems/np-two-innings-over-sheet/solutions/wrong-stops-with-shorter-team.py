import sys

import numpy as np


def over_sheet(a, b, p):
    size = (max(len(a), len(b)) + 5) // 6 * 6
    cols = []
    for team in (a, b):
        full = np.concatenate((team, np.zeros(size - len(team), dtype=np.int64)))
        cols.append(full.reshape(-1, 6).sum(axis=1))
    low = (min(len(a), len(b)) + 5) // 6
    sheet = np.stack([c[:low] for c in cols], axis=1)
    top, bottom = np.split(sheet, [p])
    return sheet, top.sum(axis=0), bottom.sum(axis=0)


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        x, y, p = int(next(d)), int(next(d)), int(next(d))
        a = np.array([int(next(d)) for _ in range(x)], dtype=np.int64)
        b = np.array([int(next(d)) for _ in range(y)], dtype=np.int64)
        a0, b0 = a.copy(), b.copy()
        sheet, first, rest = over_sheet(a, b, p)
        if not (np.array_equal(a, a0) and np.array_equal(b, b0)):
            print("an input was changed")
        elif sheet.ndim != 2 or sheet.shape[1] != 2:
            print("sheet needs two columns")
        else:
            print(len(sheet))
            for row in sheet.tolist():
                print(*row)
            print(*first.tolist())
            print(*rest.tolist())


main()
