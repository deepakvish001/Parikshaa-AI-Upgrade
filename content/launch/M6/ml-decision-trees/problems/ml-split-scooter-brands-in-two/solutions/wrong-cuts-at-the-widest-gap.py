import sys
import numpy as np


def split_brands(brand, cost, k):
    count = np.bincount(brand, minlength=k)
    total = np.bincount(brand, weights=cost, minlength=k)
    seen = np.flatnonzero(count)
    if len(seen) < 2:
        return [], 0.0
    order = seen[np.argsort(total[seen] / count[seen], kind="stable")]
    rows = np.cumsum(count[order])
    money = np.cumsum(total[order])
    n, whole = rows[-1], money[-1]
    a, s = rows[:-1], money[:-1]
    fall = (a / n) * ((n - a) / n) * (s / a - (whole - s) / (n - a)) ** 2
    top = fall.max()
    if top < 1e-9:
        return [], 0.0
    cut = int(np.argmax(np.diff(total[order] / count[order])))
    return np.sort(order[:cut + 1]), fall[cut]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        brand = data[at:at + n].copy()
        at += n
        cost = data[at:at + n].copy()
        at += n
        group, fall = split_brands(brand, cost, k)
        print(" ".join(["%.6f" % fall, str(len(group))] + [str(int(b)) for b in group]))


main()
