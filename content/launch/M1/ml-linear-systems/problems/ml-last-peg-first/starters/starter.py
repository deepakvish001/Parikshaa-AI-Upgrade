import sys
import numpy as np


def peg_turns(U, B):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        U = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        U0, B0 = U.copy(), B.copy()
        for row in peg_turns(U, B):
            out.append(" ".join("%.6f" % x for x in row))
        if not (np.array_equal(U, U0) and np.array_equal(B, B0)):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
