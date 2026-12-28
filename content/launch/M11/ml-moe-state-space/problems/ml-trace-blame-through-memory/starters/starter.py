import sys
import numpy as np


def trace_blame(x, g, s, a, b, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, N = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (T, T, T, N, N, N):
            parts.append(np.array(data[at:at + size], dtype=np.float64))
            at += size
        loss, da, db, dc, ds = trace_blame(*parts)
        print("%.6f" % loss)
        for row, size in ((da, N), (db, N), (dc, N), (ds, T)):
            print(" ".join("%.6f" % v for v in np.asarray(row).reshape(size).tolist()))


main()
