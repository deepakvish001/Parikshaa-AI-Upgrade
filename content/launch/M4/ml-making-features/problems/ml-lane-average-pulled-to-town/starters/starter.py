import sys
import numpy as np


def lane_averages(lane, spent, new_lane, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        lane = np.array(data[at:at + n], dtype=np.int64)
        at += n
        spent = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new_lane = np.array(data[at:at + q], dtype=np.int64)
        at += q
        print(" ".join("%.6f" % v for v in lane_averages(lane, spent, new_lane, m)))


main()
