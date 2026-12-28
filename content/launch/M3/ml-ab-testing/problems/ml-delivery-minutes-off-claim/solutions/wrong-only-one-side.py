import sys
import math

import numpy as np


def off_claim(minutes, claim, sigma):
    step = sigma / math.sqrt(len(minutes))
    z = (minutes.mean() - claim) / step
    p = 0.5 * math.erfc(abs(z) / math.sqrt(2))
    return z, p


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, claim, sigma = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        minutes = np.array(data[at:at + n], dtype=np.float64)
        at += n
        z, p = off_claim(minutes, claim, sigma)
        print("%.6f %.6f" % (z, p))


main()
