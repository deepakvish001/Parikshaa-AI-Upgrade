import sys
import numpy as np


def shed_bills(L, d, f, V, T, cap, plans):
    k, g, z = plans.T
    table = (V + k - 1) // k * d
    layers = L * ((4 * d * d + 2 * d * f) // k)
    lines = (2 * L + 1) * d // k
    P = table + layers + lines
    share = (P + g - 1) // g
    fixed = 12 * np.where(z >= 1, share, P)
    fixed = fixed + 2 * np.where(z >= 2, share, P)
    fixed = fixed + 2 * np.where(z >= 3, share, P)
    each = 2 * L * T * (2 * d + (3 * d + f) // k)
    rows = np.maximum(cap - fixed, 0) // each
    together = rows * g
    best = int(np.lexsort((k * g, -together))[0])
    number = best + 1 if together[best] > 0 else 0
    return np.stack([fixed, each, rows], axis=1), number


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
