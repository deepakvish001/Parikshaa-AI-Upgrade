import sys
import numpy as np


def diary_to_table(marks, subjects):
    by_child = marks.reshape(-1, subjects)
    return by_child.T


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, subjects = int(data[at]), int(data[at + 1])
        at += 2
        marks = np.array(data[at:at + n], dtype=np.int64)
        at += n
        table = diary_to_table(marks, subjects)
        print(*table.shape)
        for row in table.tolist():
            print(*row)


main()
