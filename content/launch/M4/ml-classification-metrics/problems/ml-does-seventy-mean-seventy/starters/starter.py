import sys
import numpy as np


def promise_gaps(chance, sick, bins):
    pass


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, bins = int(data[at]), int(data[at + 1])
        at += 2
        chance = data[at:at + n].copy()
        at += n
        sick = data[at:at + n].copy()
        at += n
        e, w, c = promise_gaps(chance, sick, bins)
        print("%.6f %.6f %d" % (e, w, c))


main()
