import sys
import numpy as np


def road_shape(h, d):
    first = np.diff(h)
    second = np.diff(first)
    way = np.sign(first[first != 0])
    crests = int(np.sum((way[:-1] > 0) & (way[1:] < 0)))
    dips = int(np.sum((way[:-1] < 0) & (way[1:] > 0)))
    cup = np.sign(second[second != 0])
    bends = int(np.sum(cup[:-1] != cup[1:]))
    at = int(np.argmax(np.abs(second)))
    return crests, dips, bends, at + 1, second[at] / d ** 2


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
