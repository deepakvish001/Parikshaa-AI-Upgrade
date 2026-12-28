import sys
import numpy as np


def two_gaps(A, B):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        first, second = two_gaps(A, B)
        for x, y in zip(first, second):
            out.append("%.9f %.9f" % (x, y))
    print("\n".join(out))


main()
