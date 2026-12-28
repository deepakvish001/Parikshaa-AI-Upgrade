import sys
import numpy as np


def mirror_table(table):
    first = table[:, 0]
    size = np.sqrt(first @ first)
    if size == 0:
        return table.copy()
    alpha = size if first[0] < 0 else -size
    v = first.copy()
    v[0] -= alpha
    along = v @ table
    return table - np.outer(v, along * (1 / (v @ v)))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        table = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        keep = table.copy()
        new = mirror_table(table)
        if not np.array_equal(keep, table):
            out.append("the inputs were changed")
        for row in np.round(new, 6) + 0.0:
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
