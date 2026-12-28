import sys
import numpy as np


def road_shape(h, d):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), float(data[at + 1])
        at += 2
        h = np.array(data[at:at + n], dtype=np.int64)
        at += n
        crests, dips, bends, place, value = road_shape(h, d)
        print("%d %d %d %d %.9f" % (crests, dips, bends, place, value))


main()
