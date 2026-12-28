import sys
import numpy as np


def widest_lane(tea, toy):
    # TODO: return width, a, b, c and the number of touching stalls
    return 0.0, 0.0, 0.0, 0.0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        tea = data[at:at + 2 * m].reshape(m, 2).copy()
        at += 2 * m
        toy = data[at:at + 2 * k].reshape(k, 2).copy()
        at += 2 * k
        width, a, b, c, touch = widest_lane(tea, toy)
        print("%.9f %.9f %.9f %.9f %d" % (width + 0.0, a + 0.0, b + 0.0, c + 0.0, touch))


main()
