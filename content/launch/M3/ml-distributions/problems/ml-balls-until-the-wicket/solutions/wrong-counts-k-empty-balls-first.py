import sys
import numpy as np


def wicket_waits(p, k, q):
    before = np.power(1.0 - p, k - 1)
    on = before * (1.0 - p) * p
    after = before * (1.0 - p)
    if p == 1:
        fewest = np.ones(len(q), dtype=np.int64)
    else:
        balls = np.log(1.0 - q + 1e-12) / np.log1p(-p)
        fewest = np.maximum(np.ceil(balls), 1).astype(np.int64)
    return on, after, 1.0 / p, fewest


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
