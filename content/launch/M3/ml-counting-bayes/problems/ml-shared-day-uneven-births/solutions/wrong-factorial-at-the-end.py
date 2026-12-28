import sys
import numpy as np


def shared_day(births, sizes):
    p = births[births > 0] / births.sum()
    top = int(sizes.max())
    apart = np.zeros(top + 1)
    apart[0] = 1.0
    group = np.arange(1, top + 1, dtype=np.float64)
    for chance in p:
        apart[1:] += chance * apart[:-1]
    orders = np.cumprod(np.concatenate(([1.0], group)))
    return np.clip(1.0 - (apart * orders)[sizes], 0.0, 1.0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        d, q = int(data[at]), int(data[at + 1])
        at += 2
        births = data[at:at + d].copy()
        at += d
        sizes = data[at:at + q].copy()
        at += q
        print(" ".join("%.9f" % x for x in shared_day(births, sizes)))


main()
