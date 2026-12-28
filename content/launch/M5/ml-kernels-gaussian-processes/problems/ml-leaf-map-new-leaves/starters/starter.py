import sys
import numpy as np


def map_leaves(old, new, gamma, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        gamma = float(data[at + 4])
        at += 5
        old = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        spread, place = map_leaves(old, new, gamma, k)
        out.append(" ".join("%.8f" % x for x in spread))
        for row in place:
            out.append(" ".join("%.8f" % x for x in row))
    print("\n".join(out))


main()
