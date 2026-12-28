import sys
import numpy as np


def quiet_pairs(rows, tol):
    size = np.sqrt((rows * rows).sum(axis=1))
    loud = size > 0
    unit = rows[loud] / size[loud][:, None]
    share = np.abs(rows[loud] @ rows[loud].T)
    return int(np.triu(share <= tol, 1).sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        kept = rows.copy()
        print(quiet_pairs(rows, tol))
        if not np.array_equal(rows, kept):
            print("the inputs were changed")


main()
