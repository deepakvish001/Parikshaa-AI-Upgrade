import sys
import numpy as np


def area_and_shape_slopes(u, du, v, dv):
    area = np.zeros(len(u), dtype=np.float64)
    area[:] = du * v + u * dv
    shape = np.zeros(len(u), dtype=np.float64)
    ok = v != 0
    shape[ok] = (du[ok] * v[ok] - u[ok] * dv[ok]) / v[ok] ** 2
    return area, shape


def read_row(words):
    whole = not any("." in w for w in words)
    return np.array(words, dtype=np.float64).astype(np.int64 if whole else np.float64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = []
        for _ in range(4):
            rows.append(read_row(data[at:at + n]))
            at += n
        area, shape = area_and_shape_slopes(*rows)
        print(" ".join("%.9f" % x for x in area))
        print(" ".join("%.9f" % x for x in shape))


main()
