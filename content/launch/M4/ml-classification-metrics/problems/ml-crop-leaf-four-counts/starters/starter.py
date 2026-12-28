import sys
import numpy as np


def leaf_table(truth, guess):
    # TODO: count the four boxes
    return np.zeros((2, 2), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        truth = np.array(data[at:at + n], dtype=np.int64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.int64)
        at += n
        table = leaf_table(truth, guess)
        for r in range(2):
            print(int(table[r][0]), int(table[r][1]))


main()
