import sys
import numpy as np


def margin_bill(score, side, margin, squared):
    gap = np.maximum(0.0, margin - side * score)
    pays = gap > 0
    if squared:
        cost, slope = gap ** 2, -2.0 * side * gap
    else:
        cost, slope = gap, -side * pays
    k = max(1, int(pays.sum()))
    return cost.sum() / k, int(pays.sum()), slope / k


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, margin, form = int(data[at]), float(data[at + 1]), data[at + 2]
        at += 3
        score = np.array(data[at:at + n], dtype=np.float64)
        at += n
        side = np.array(data[at:at + n], dtype=np.float64)
        at += n
        mean, paying, slopes = margin_bill(score, side, margin, form == "squared")
        print("%.8f %d" % (mean, paying))
        print(" ".join("%.8f" % (v + 0.0) for v in slopes))


main()
