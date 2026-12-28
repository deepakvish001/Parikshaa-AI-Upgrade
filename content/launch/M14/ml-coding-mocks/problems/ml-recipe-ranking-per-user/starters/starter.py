import sys
import numpy as np


def order_quality(score, label, person):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = np.array(data[at:at + n], dtype=np.float64)
        label = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        person = np.array(data[at + 2 * n:at + 3 * n], dtype=np.int64)
        at += 3 * n
        whole, joined = order_quality(score, label, person)
        print("%.6f %.6f" % (whole, joined))


main()
