import sys
import numpy as np


def leaf_table(truth, guess):
    healthy, sick = truth == 0, truth == 1
    said_healthy, said_sick = guess == 0, guess == 1
    n = len(truth)
    return np.array([
        [int((healthy & said_healthy).mean() * n), int((healthy & said_sick).mean() * n)],
        [int((sick & said_healthy).mean() * n), int((sick & said_sick).mean() * n)],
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
