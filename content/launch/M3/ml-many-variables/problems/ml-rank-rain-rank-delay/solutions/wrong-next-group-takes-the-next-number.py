import sys
import numpy as np


def places(values):
    _, group, size = np.unique(values, return_inverse=True, return_counts=True)
    middle = np.arange(1, len(size) + 1) - (len(size) + 1) / 2 + (len(values) + 1) / 2
    return middle[group]


def order_match(rain, delay):
    a = places(rain)
    b = places(delay)
    a = a - (len(a) + 1) / 2
    b = b - (len(b) + 1) / 2
    down = np.sqrt((a @ a) * (b @ b))
    return a @ b / down if down > 0 else 0.0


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
