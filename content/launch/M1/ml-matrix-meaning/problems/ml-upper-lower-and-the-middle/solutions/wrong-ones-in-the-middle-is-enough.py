import sys
import numpy as np


def board_shape(A):
    near = 1e-9
    middle = np.diag(A)
    below_empty = np.abs(np.tril(A, -1)).max() <= near
    above_empty = np.abs(np.triu(A, 1)).max() <= near
    size = float(np.prod(middle))
    if np.abs(middle - 1).max() <= near:
        return "identity", size
    if below_empty and above_empty:
        if np.abs(middle - 1).max() <= near:
            return "identity", size
        return "diagonal", size
    if below_empty:
        return "upper", size
    if above_empty:
        return "lower", size
    return "none", 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        kept = A.copy()
        name, size = board_shape(A)
        if not np.array_equal(A, kept):
            print("the inputs were changed")
        print("%s %.6f" % (name, size))


main()
