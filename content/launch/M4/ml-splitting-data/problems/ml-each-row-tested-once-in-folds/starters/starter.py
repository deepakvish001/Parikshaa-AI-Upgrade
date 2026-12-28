import sys
import numpy as np


def fold_errors(sales, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        errors, score = fold_errors(sales, k)
        print(" ".join("%.6f" % e for e in errors))
        print("%.6f" % score)


main()
