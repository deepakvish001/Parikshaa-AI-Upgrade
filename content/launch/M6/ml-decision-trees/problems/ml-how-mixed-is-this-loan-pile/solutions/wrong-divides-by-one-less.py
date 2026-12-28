import sys
import numpy as np


def how_mixed(counts, amounts):
    p = counts / counts.sum()
    seen = p[p > 0]
    e = np.sum(seen * np.log2(1 / seen))
    g = 1 - np.sum(p ** 2)
    v = np.sum((amounts - amounts.mean()) ** 2) / max(1, len(amounts) - 1)
    return e, g, v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        counts = np.array(data[at:at + k], dtype=np.int64)
        at += k
        amounts = np.array(data[at:at + m], dtype=np.float64)
        at += m
        e, g, v = how_mixed(counts, amounts)
        print("%.6f %.6f %.6f" % (e, g, v))


main()
