import sys
import numpy as np


def places(values):
    _, group, size = np.unique(values, return_inverse=True, return_counts=True)
    middle = np.cumsum(size) - (size - 1) / 2
    return middle[group]


def order_match(rain, delay):
    a = places(rain)
    b = places(delay)
    a = a - (len(a) + 1) / 2
    b = b - (len(b) + 1) / 2
    n = len(a)
    if a @ a == 0 or b @ b == 0:
        return 0.0
    return 1 - 6 * ((a - b) @ (a - b)) / (n * (n * n - 1.0))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rain = np.array(data[at:at + n], dtype=np.float64)
        at += n
        delay = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f" % order_match(rain, delay))


main()
