import sys
import numpy as np


def read_the_slip(A, b):
    return "none", None


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        T = np.array(data[at:at + m * (n + 1)], dtype=np.int64).reshape(m, n + 1)
        at += m * (n + 1)
        A, b = T[:, :n].copy(), T[:, n].copy()
        kind, more = read_the_slip(A, b)
        if kind == "one":
            print("one " + " ".join("%.6f" % x for x in more))
        elif kind == "many":
            print("many %d" % more)
        else:
            print("none")
        if not (np.array_equal(A, T[:, :n]) and np.array_equal(b, T[:, n])):
            print("the inputs were changed")


main()
