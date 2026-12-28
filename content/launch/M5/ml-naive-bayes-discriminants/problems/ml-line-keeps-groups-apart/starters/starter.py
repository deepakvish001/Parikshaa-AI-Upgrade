import sys
import numpy as np


def best_line(X, group, K, ridge):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        ridge = float(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        group = np.array(data[at:at + n], dtype=np.int64)
        at += n
        w, ratio, shadows = best_line(X, group, K, ridge)
        out.append(" ".join("%.6f" % v for v in w))
        out.append("%.6f" % ratio)
        out.append(" ".join("%.6f" % v for v in shadows))
    print("\n".join(out))


main()
