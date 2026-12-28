import sys
import numpy as np


def true_fraud_rate(curve, rides, age, seen):
    return 0.0, 0.0, 0.0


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
