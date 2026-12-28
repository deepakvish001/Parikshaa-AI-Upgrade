import sys
import numpy as np


def mark_cans(old, marks, new):
    b = 12
    votes = np.zeros((b, b, b))
    np.add.at(votes, tuple((old * b // 1000).T), 2 * marks - 1)
    return (votes[tuple((new * b // 1000).T)] > 0).astype(int)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 2
    for _ in range(int(data[0])):
        n, m = int(data[at + 2]), int(data[at + 3])
        at += 4
        rows = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        new = data[at:at + 3 * m].reshape(m, 3)
        at += 3 * m
        print(*mark_cans(rows[:, :3], rows[:, 3], new).tolist())


main()
