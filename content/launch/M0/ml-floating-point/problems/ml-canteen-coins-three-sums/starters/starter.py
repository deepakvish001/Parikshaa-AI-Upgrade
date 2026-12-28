import sys
import numpy as np


def three_totals(coins):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        coins = np.array(data[at + 1:at + 1 + n], dtype=np.float64).astype(np.float32)
        at += 1 + n
        print(" ".join("%.9g" % (float(v) + 0.0) for v in three_totals(coins)))


main()
