import sys
import numpy as np


def bead_sinks(pull, pad, weight):
    return np.zeros(len(pad))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        pull = data[at:at + n + 1].copy()
        at += n + 1
        pad = data[at:at + n].copy()
        at += n
        weight = data[at:at + n].copy()
        at += n
        print(" ".join("%.6f" % v for v in bead_sinks(pull, pad, weight)))


main()
