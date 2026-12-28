import sys
import numpy as np


def true_fraud_rate(curve, rides, age, seen):
    known = np.cumsum(curve) / curve.sum()
    w = known[np.minimum(age, len(curve) - 1)]
    k = rides / 1000.0
    heard = float((k * w).sum())
    count = int(seen.sum())
    if heard == 0 or count == 0:
        return 0.0, 0.0, 0.0
    ok = k * w > 0
    rate = float((seen[ok] / (k * w)[ok]).mean())
    return rate, np.sqrt(count) / heard, rate * float((k * (1 - w)).sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        c, m = int(data[at]), int(data[at + 1])
        at += 2
        curve = np.array(data[at:at + c], dtype=np.int64)
        at += c
        rides, age, seen = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(3, m)
        at += 3 * m
        print("%.6f %.6f %.6f" % true_fraud_rate(curve, rides, age, seen))


main()
