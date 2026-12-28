import math
import sys
import numpy as np


def likeness(A, B, kind, gamma, c, degree):
    K = np.zeros((len(A), len(B)))
    A, B = A.tolist(), B.tolist()
    for i, a in enumerate(A):
        for j, b in enumerate(B):
            if kind == "poly":
                total = 0.0
                for u, v in zip(a, b):
                    total += u * v
                K[i, j] = (gamma * total + c) ** degree
            else:
                total = 0.0
                for u, v in zip(a, b):
                    total += (u - v) ** 2
                K[i, j] = math.exp(-gamma * total)
    return K


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        kind, gamma, c, degree = data[at + 3], float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        A = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        B = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        K = np.asarray(likeness(A, B, kind, gamma, c, degree))
        if K.shape != (n, m):
            print("wrong shape", K.shape)
            continue
        for mean, first, last in zip(K.mean(axis=1), K[:, 0], K[:, -1]):
            print("%.10e %.10e %.10e" % (mean, first, last))
        if kind == "rbf":
            print("above %d" % int((K > 1).sum()))


main()
