import sys
import numpy as np


def level_rows(label, key, draw):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        w = int(data[at + 1 + 2 * n])
        label, key = data[at + 1:at + 1 + n], data[at + 1 + n:at + 1 + 2 * n]
        at += 2 + 2 * n
        draw = data[at:at + w]
        at += w
        for rows in level_rows(label, key, draw):
            print(" ".join(map(str, [len(rows)] + rows.tolist())))


main()
