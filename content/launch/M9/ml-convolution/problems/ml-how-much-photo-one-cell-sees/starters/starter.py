import sys
import numpy as np


def view_of_cells(n, layers, cells):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, L, q = (int(v) for v in data[at:at + 3])
        at += 3
        layers = data[at:at + 4 * L].reshape(L, 4)
        at += 4 * L
        cells = data[at:at + q]
        at += q
        size, field, jump, centre, box = view_of_cells(n, layers, cells)
        out.append("%d %d %d %.6f" % (size, field, jump, centre))
        for a, b in box.tolist():
            out.append("%d %d" % (a, b))
    print("\n".join(out))


main()
