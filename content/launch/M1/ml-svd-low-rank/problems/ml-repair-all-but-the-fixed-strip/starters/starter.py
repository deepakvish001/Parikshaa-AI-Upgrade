import sys
import numpy as np


def repair_map(A, p, k, w):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, p, k = [int(v) for v in data[at:at + 4]]
        at += 4
        w = np.array(data[at:at + m], dtype=np.float64)
        at += m
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        result = repair_map(A, p, k, w)
        if result is None:
            out.append("impossible")
            continue
        for row in np.round(np.asarray(result[0], dtype=np.float64), 6) + 0.0:
            out.append(" ".join("%.6f" % v for v in row))
        out.append("%.6f" % result[1])
    print("\n".join(out))


main()
