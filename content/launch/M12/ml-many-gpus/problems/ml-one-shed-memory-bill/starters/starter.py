import sys
import numpy as np


def shed_bills(L, d, f, V, T, cap, plans):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        L, d, f, V, T, cap, m = (int(x) for x in data[at:at + 7])
        at += 7
        plans = data[at:at + 3 * m].reshape(m, 3)
        at += 3 * m
        table, best = shed_bills(L, d, f, V, T, cap, plans)
        out += ["%d %d %d" % tuple(row) for row in table.tolist()]
        out.append(str(int(best)))
    print("\n".join(out))


main()
