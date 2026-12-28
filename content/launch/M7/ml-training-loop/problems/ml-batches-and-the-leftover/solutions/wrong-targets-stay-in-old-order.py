import sys
import numpy as np


def kiln_loads(x, y, order, size, keep_last):
    n = len(order)
    end = n if keep_last else n - n % size
    loads = []
    for start in range(0, end, size):
        rows = order[start:start + size]
        loads.append((x[rows], y[start:start + size]))
    return loads


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, keep = (int(v) for v in data[at:at + 4])
        at += 4
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        order = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loads = kiln_loads(x, y, order, size, keep == 1)
        print(len(loads))
        for xb, yb in loads:
            numbers = list(xb.mean(axis=0)) + [yb[0], yb[-1]]
            print(len(xb), " ".join("%.6f" % v for v in numbers))


main()
