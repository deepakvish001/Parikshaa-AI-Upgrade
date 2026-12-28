import sys
import numpy as np


def four_errors(truth, guess):
    y = truth.astype(np.float64)
    miss = guess.astype(np.float64) - y
    mae = np.abs(miss).mean()
    mse = (miss * miss).mean()
    if truth.min() == truth.max():
        r2 = 1.0 if mse == 0 else 0.0
    else:
        spread = ((y - y.mean()) ** 2).mean()
        r2 = max(0.0, 1 - mse / spread)
    return mae, mse, np.sqrt(mse), r2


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
