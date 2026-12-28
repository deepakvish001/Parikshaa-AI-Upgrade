import sys
import numpy as np


def fold_rates(shop, back, fold, m):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = data[at:at + 2].tolist()
        at += 2
        shop = data[at:at + n].copy()
        back = data[at + n:at + 2 * n].copy()
        fold = data[at + 2 * n:at + 3 * n].copy()
        at += 3 * n
        out.append(" ".join("%.6f" % x for x in fold_rates(shop, back, fold, m)))
    print("\n".join(out))


main()
