import sys
import numpy as np


def board_shape(A):
    pass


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
