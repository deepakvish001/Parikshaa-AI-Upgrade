import sys
import numpy as np


def best_stops(share, variances, K):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, D, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        share = np.array(data[at:at + T + 1], dtype=np.float64)
        at += T + 1
        variances = np.array(data[at:at + D], dtype=np.float64)
        at += D
        cost, plan = best_stops(share, variances, K)
        print("%.9f" % cost)
        print(*plan)


main()
