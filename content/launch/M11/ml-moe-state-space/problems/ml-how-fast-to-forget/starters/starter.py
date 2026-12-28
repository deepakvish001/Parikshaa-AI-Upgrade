import sys
import numpy as np


def read_with_gate(X, G, g, U, R, P, D):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    out = []
    for _ in range(int(data[0])):
        n, d, N = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X, G, g = table(n, d), table(d, d), table(1, d)[0]
        U, R, P, D = table(N, d), table(N, d), table(d, N), table(1, d)[0]
        Y, H = read_with_gate(X, G, g, U, R, P, D)
        for row in np.asarray(Y).reshape(n, d).tolist() + np.asarray(H).reshape(d, N).tolist():
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
