import sys
import numpy as np


def yes_no_bill(logit, label, yes_weight):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, yes_weight = int(data[at]), float(data[at + 1])
        at += 2
        logit = np.array(data[at:at + n], dtype=np.float64)
        at += n
        label = np.array(data[at:at + n], dtype=np.float64)
        at += n
        loss, mean = yes_no_bill(logit, label, yes_weight)
        print(" ".join("%.6f" % v for v in loss))
        print("%.6f" % mean)


main()
