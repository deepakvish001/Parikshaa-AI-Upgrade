import sys
import numpy as np


def new_recipes(A):
    left = A.copy()
    scale = np.abs(A).max(axis=1)
    found = []
    for i in range(len(left)):
        row = left[i]
        col = int(np.argmax(np.abs(row)))
        if abs(row[col]) <= 1e-9 * scale[i]:
            continue
        found.append(i + 1)
        times = left[i + 1:, col] / row[col]
        for r in range(i + 1, len(left)):
            for c in range(len(row)):
                left[r, c] -= times[r - i - 1] * row[c]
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
