import sys
import numpy as np


def load_report(km, on, off):
    load = np.cumsum(on - off)
    gap = np.diff(km)
    work = int(load[:-1].sum()) * int(km[-1] - km[0]) // len(gap)
    return load, gap, work


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        n = int(d[p])
        a = np.array(d[p + 1:p + 1 + 3 * n], dtype=np.int64).reshape(3, n)
        p += 1 + 3 * n
        load, gap, work = load_report(a[0], a[1], a[2])
        print(*np.asarray(load).tolist())
        print(*np.asarray(gap).tolist())
        print(work)


main()
