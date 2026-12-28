import sys
import numpy as np


def average_guess(values, n, c):
    values = np.unique(values)
    true = float(np.mean((values - values.mean()) ** 2))
    average = true * (n - 1) / (n - c)
    return average, true * (c - 1) / (n - c)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, n, c = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        values = np.array(data[at:at + size], dtype=np.float64)
        at += size
        print("%.8f %.8f" % average_guess(values, n, c))


main()
