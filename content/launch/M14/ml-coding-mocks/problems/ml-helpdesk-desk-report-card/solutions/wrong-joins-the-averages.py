import sys
import numpy as np


def desk_report(real, sent, k):
    hits = np.bincount(real[real == sent], minlength=k)
    told = np.bincount(sent, minlength=k)
    have = np.bincount(real, minlength=k)
    table = np.zeros((k, 3))
    np.divide(hits, told, out=table[:, 0], where=told > 0)
    np.divide(hits, have, out=table[:, 1], where=have > 0)
    both = told + have
    np.divide(2 * hits, both, out=table[:, 2], where=both > 0)
    p, r = table[both > 0, 0].mean(), table[both > 0, 1].mean()
    return table, (2 * p * r / (p + r) if p + r > 0 else 0.0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        real = data[at:at + n]
        sent = data[at + n:at + 2 * n]
        at += 2 * n
        table, macro = desk_report(real, sent, k)
        for row in table:
            print("%.6f %.6f %.6f" % (row[0], row[1], row[2]))
        print("%.6f" % macro)


main()
