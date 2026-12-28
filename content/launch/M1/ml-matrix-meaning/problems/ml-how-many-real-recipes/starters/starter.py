import sys
import numpy as np


def new_recipes(A):
    pass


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
