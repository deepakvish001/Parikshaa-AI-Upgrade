import sys
import numpy as np


def separate_hums(X, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        X = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        kept = X.copy()
        Z, angle, score = separate_hums(X, m)
        if not np.array_equal(X, kept):
            print("input changed")
            continue
        print("%.6f %.6f" % (angle, score))
        print("\n".join("%.6f %.6f" % (a, b) for a, b in Z.tolist()))


main()
