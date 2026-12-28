import sys
import numpy as np


def four_errors(truth, guess):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        truth = np.array(data[at + 1:at + 1 + n], dtype=np.int32)
        guess = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int32)
        at += 1 + 2 * n
        mae, mse, rmse, r2 = four_errors(truth, guess)
        print("%.6f %.6f %.6f %.6f" % (mae, mse, rmse, r2))


main()
