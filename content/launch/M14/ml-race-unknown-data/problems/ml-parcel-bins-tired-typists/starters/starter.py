import sys
import numpy as np


def sort_parcels(old, typed, new):
    return np.zeros(len(new), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d = (int(x) for x in data[at + 2:at + 5])
        at += 5
        block = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        new = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        got = sort_parcels(block[:, :d], block[:, d].astype(np.int64), new)
        print(" ".join(str(int(x)) for x in got))


main()
