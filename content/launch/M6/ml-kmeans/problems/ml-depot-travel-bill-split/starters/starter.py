import sys
import numpy as np


def travel_bill(stalls, owner, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = (int(v) for v in data[at:at + 3])
        at += 3
        stalls = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        owner = np.array(data[at:at + n], dtype=np.int64)
        at += n
        bills, whole, share = travel_bill(stalls, owner, k)
        print(" ".join("%.6f" % b for b in bills))
        print("%.6f %.6f" % (whole, share))


main()
