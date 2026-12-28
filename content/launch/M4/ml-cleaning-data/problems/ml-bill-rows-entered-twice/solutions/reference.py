import sys
import numpy as np


def keep_first(rows):
    _, first = np.unique(rows, axis=0, return_index=True)
    return rows[np.sort(first)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * c], dtype=np.int64).reshape(n, c)
        at += n * c
        kept = keep_first(rows)
        print(len(kept))
        for row in kept:
            print(" ".join(map(str, row)))


main()
