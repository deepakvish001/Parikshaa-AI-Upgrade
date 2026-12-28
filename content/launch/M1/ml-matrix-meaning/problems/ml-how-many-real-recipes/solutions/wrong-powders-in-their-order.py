import sys
import numpy as np


def new_recipes(A):
    left = A.copy()
    scale = np.abs(A).max(axis=1)
    found = []
    for i in range(len(left)):
        row = left[i]
        col = min(len(found), len(row) - 1)
        if abs(row[col]) <= 1e-9 * scale[i]:
            continue
        found.append(i + 1)
        times = left[i + 1:, col] / row[col]
        left[i + 1:] -= times[:, None] * row
        left[i + 1:, col] = 0.0
    return found


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        kept = A.copy()
        found = [int(x) for x in new_recipes(A)]
        if not np.array_equal(A, kept):
            print("the inputs were changed")
        print(*([len(found)] + found))


main()
