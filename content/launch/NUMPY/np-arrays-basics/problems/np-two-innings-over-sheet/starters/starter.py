import sys

import numpy as np


def over_sheet(a, b, p):
    # TODO: your code here
    return np.zeros((1, 2), dtype=np.int64), a[:2], b[:2]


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
