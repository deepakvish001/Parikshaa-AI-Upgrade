import sys
import numpy as np


def patch_size(A):
    return 0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        A0 = A.copy()
        sign, size = patch_size(A)
        print("%d %.6f" % (sign, size))
        if not np.array_equal(A, A0):
            print("the inputs were changed")


main()
