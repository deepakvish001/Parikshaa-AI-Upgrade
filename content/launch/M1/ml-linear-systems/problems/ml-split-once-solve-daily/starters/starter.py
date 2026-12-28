import sys
import numpy as np


def split(A):
    pass


def solve_days(order, L, U, B):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        order, L, U = split(A)
        X = solve_days(order, L, U, B)
        out.append(" ".join(str(int(i)) for i in order))
        for table in (np.tril(L, -1) + np.triu(U), X):
            for row in table:
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
