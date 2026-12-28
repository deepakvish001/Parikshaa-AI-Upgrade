import sys
import numpy as np


def gap_per_metric(a, b):
    n1, n2 = len(a), len(b)
    flat = (a.max(axis=0) == a.min(axis=0)) & (b.max(axis=0) == b.min(axis=0))
    ea = a.var(axis=0, ddof=1) / n1
    eb = b.var(axis=0, ddof=1) / n2
    pool = (ea * n1 * (n1 - 1) + eb * n2 * (n2 - 1)) / (n1 + n2 - 2)
    both = np.where(flat, 1.0, pool * (1 / n1 + 1 / n2))
    t = (a.mean(axis=0) - b.mean(axis=0)) / np.sqrt(both)
    low = np.where(flat, 1.0, ea ** 2 / (n1 - 1) + eb ** 2 / (n2 - 1))
    df = np.full(len(low), n1 + n2 - 2.0)
    return np.where(flat, 0.0, t), np.where(flat, 0.0, df)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n1, n2, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        a = np.array(data[at:at + n1 * k], dtype=np.float64).reshape(n1, k)
        at += n1 * k
        b = np.array(data[at:at + n2 * k], dtype=np.float64).reshape(n2, k)
        at += n2 * k
        t, df = gap_per_metric(a, b)
        print(" ".join("%.6f" % x for x in t))
        print(" ".join("%.6f" % x for x in df))


main()
