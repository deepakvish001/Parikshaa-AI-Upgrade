import sys
import numpy as np


def order_match(rain, delay):
    pass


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
