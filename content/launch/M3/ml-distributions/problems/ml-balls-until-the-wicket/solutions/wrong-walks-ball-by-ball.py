import sys
import numpy as np


def wicket_waits(p, k, q):
    before = np.power(1.0 - p, k - 1)
    on = before * p
    after = before * (1.0 - p)
    fewest = []
    for want in q.tolist():
        n, none_yet = 1, 1.0 - p
        while 1.0 - none_yet < want - 1e-12:
            n += 1
            none_yet *= 1.0 - p
        fewest.append(n)
    return on, after, 1.0 / p, np.array(fewest, dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, r = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        k = np.array(data[at:at + m], dtype=np.int64)
        at += m
        q = np.array(data[at:at + r], dtype=np.float64)
        at += r
        on, after, mean, fewest = wicket_waits(p, k, q)
        print("%.6f" % mean)
        for a, b in zip(on, after):
            print("%.6f %.6f" % (a, b))
        print(" ".join("%d" % n for n in fewest))


main()
