import sys
import numpy as np


def tune_branches(v0, gains, targets):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, v0 = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gains = np.array(data[at:at + n], dtype=np.float64)
        at += n
        targets = np.array(data[at:at + k], dtype=np.float64)
        at += k
        c, rule = tune_branches(v0, gains, targets)
        print(" ".join("%.9f" % v for v in c))
        print("%.9f" % rule)


main()
