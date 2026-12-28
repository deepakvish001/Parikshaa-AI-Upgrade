import sys
import numpy as np


def yes_no_bill(logit, label, yes_weight):
    if_yes = np.logaddexp(0.0, -logit)
    if_no = np.logaddexp(0.0, logit)
    loss = yes_weight * label * if_yes + (1.0 - label) * if_no
    return loss, loss.sum() / np.where(label == 1, yes_weight, 1.0).sum()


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
