import sys
import numpy as np


def fair_test_rows(labels, keys, take):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, take = int(data[at]), int(data[at + 1])
        at += 2
        labels = data[at:at + n]
        at += n
        keys = data[at:at + n]
        at += n
        counts, rows = fair_test_rows(labels, keys, take)
        print(" ".join(map(str, np.asarray(counts).tolist())))
        print(" ".join(map(str, np.asarray(rows).tolist())))


main()
