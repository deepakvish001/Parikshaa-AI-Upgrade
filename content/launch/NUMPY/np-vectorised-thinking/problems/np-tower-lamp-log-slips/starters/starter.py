import sys
import numpy as np


def slips(a, k):
    # return (colours, lengths)
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        a = data[at + 2:at + 2 + n]
        at += 2 + n
        colours, size = slips(a, int(k))
        pairs = np.column_stack((colours, size)).ravel()
        print(" ".join(map(str, [len(colours)] + pairs.tolist())))


main()
