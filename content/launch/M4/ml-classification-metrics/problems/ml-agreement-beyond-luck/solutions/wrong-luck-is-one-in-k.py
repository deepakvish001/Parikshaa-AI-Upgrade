import sys
import numpy as np


def beyond_luck(table):
    total = table.sum()
    r = table.sum(axis=1) / total
    c = table.sum(axis=0) / total
    a = np.trace(table) / total
    e = 1.0 / len(r) if len(r) > 1 else r @ c
    left, right = 1.0 - r @ r, 1.0 - c @ c
    kappa = (a - e) / (1.0 - e) if e < 1.0 else 0.0
    mcc = (a - e) / np.sqrt(left * right) if r.max() < 1.0 and c.max() < 1.0 else 0.0
    return a, kappa, mcc


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        table = data[at:at + k * k].reshape(k, k).copy()
        at += k * k
        print("%.6f %.6f %.6f" % tuple(float(v) for v in beyond_luck(table)))


main()
