import sys
import numpy as np


def when_to_stop(train, val, patience, gain):
    kept, stop, wait = 0, len(val), 0
    to_beat = np.inf
    for e, loss in enumerate(val):
        if loss < to_beat - gain:
            kept, wait = e, 0
            to_beat = loss
        else:
            to_beat = min(to_beat, loss)
            wait += 1
            if wait == patience:
                stop = e + 1
                break
    return kept + 1, stop, val[kept] - train[kept]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, patience, gain = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        train = np.array(data[at:at + n], dtype=np.float64)
        at += n
        val = np.array(data[at:at + n], dtype=np.float64)
        at += n
        kept, stop, gap = when_to_stop(train, val, patience, gain)
        print("%d %d %.8f" % (kept, stop, gap))


main()
