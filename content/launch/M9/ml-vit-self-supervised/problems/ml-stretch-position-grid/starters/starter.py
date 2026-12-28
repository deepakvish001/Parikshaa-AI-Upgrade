import sys
import numpy as np


def stretch_positions(table, old, new):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        gh, gw, nh, nw, D = [int(x) for x in data[at:at + 5]]
        at += 5
        size = (1 + gh * gw) * D
        table = np.array(data[at:at + size], dtype=np.float64).reshape(-1, D)
        at += size
        for row in np.asarray(stretch_positions(table, (gh, gw), (nh, nw))).tolist():
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
