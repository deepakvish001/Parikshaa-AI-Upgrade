import sys
import numpy as np


def lesson(Z, V, y, T, a):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, c, T, a = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        Z = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        V = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slope = lesson(Z, V, y, T, a)
        out.append("%.6f" % loss)
        for row in slope.tolist():
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
