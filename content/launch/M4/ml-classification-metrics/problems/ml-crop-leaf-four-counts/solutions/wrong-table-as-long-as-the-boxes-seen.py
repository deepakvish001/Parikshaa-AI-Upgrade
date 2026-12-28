import sys
import numpy as np


def leaf_table(truth, guess):
    return np.bincount(2 * truth + guess).reshape(2, 2)
    healthy, sick = truth == 0, truth == 1
    said_healthy, said_sick = guess == 0, guess == 1
    return np.array([
        [(healthy & said_healthy).sum(), (healthy & said_sick).sum()],
        [(sick & said_healthy).sum(), (sick & said_sick).sum()],
    ])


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
