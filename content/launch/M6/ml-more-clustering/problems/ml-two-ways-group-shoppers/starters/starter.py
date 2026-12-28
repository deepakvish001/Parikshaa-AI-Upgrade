import sys
import numpy as np


def compare_groups(made, true):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        made = data[at + 1:at + 1 + n]
        true = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        rand, purity, nmi = compare_groups(made, true)
        print("%.9f %.9f %.9f" % (rand, purity, nmi))


main()
