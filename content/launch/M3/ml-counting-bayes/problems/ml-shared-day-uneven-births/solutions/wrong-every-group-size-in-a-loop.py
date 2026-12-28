import sys
import numpy as np


def shared_day(births, sizes):
    births = births.tolist()
    sizes = sizes.tolist()
    total = sum(births)
    top = max(sizes)
    apart = [0.0] * (top + 1)
    apart[0] = 1.0
    seen = 0
    for b in births:
        if b == 0:
            continue
        p = b / total
        seen += 1
        for k in range(min(seen, top), 0, -1):
            apart[k] += k * p * apart[k - 1]
    return np.array([min(1.0, max(0.0, 1.0 - apart[s])) for s in sizes])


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
