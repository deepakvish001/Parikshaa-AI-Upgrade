import sys
import numpy as np


def echo_forecast(load, order, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, order, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        load = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for part in echo_forecast(load, order, steps):
            print(" ".join("%.6f" % v for v in part))


main()
