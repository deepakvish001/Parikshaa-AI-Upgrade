import sys
import numpy as np


def settle_vans(houses, starts, limit):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, limit = (int(v) for v in data[at:at + 4])
        at += 4
        houses = data[at:at + n * d].reshape(n, d)
        at += n * d
        starts = data[at:at + k * d].reshape(k, d)
        at += k * d
        picks, vans, rounds, spread = settle_vans(houses, starts, limit)
        print("%d %.6f" % (rounds, spread))
        print(" ".join(str(int(p)) for p in picks))
        for c in vans:
            print(" ".join("%.6f" % v for v in c))


main()
