import sys
import numpy as np


def read_sweep(losses, lo, hi, beta, factor, skip):
    return 0, -1, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        lo, hi, beta, factor = [float(v) for v in data[at + 1:at + 5]]
        skip = int(data[at + 5])
        at += 6
        losses = np.array(data[at:at + n], dtype=np.float64)
        at += n
        kept, i, x, d = read_sweep(losses, lo, hi, beta, factor, skip)
        print("%d %d %.9f %.9f" % (kept, i, x, d))


main()
