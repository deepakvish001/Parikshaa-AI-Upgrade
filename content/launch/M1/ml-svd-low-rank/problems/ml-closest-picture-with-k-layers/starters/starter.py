import sys
import numpy as np


def closest_table(A, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, k = [int(x) for x in data[at:at + 3]]
        at += 3
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        T, left = closest_table(A, k)
        out.append("%.5f" % left)
        for row in T.tolist():
            out.append(" ".join("%.5f" % x for x in row))
    print("\n".join(out))


main()
