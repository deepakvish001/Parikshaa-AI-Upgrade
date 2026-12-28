import sys
import numpy as np


def train_with_ring(A, left, right, Q, m, lr, T):
    # TODO: your code here
    return np.zeros(len(left)), np.zeros((Q, A.shape[1])), 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n, D, d, Q = (int(v) for v in data[at:at + 5])
        m, lr, T = (float(v) for v in data[at + 5:at + 8])
        at += 8
        A = np.array(data[at:at + D * d], dtype=np.float64).reshape(D, d)
        at += D * d
        size = S * 2 * n * D
        views = np.array(data[at:at + size], dtype=np.float64).reshape(S, 2, n, D)
        at += size
        losses, ring, slot = train_with_ring(A, views[:, 0], views[:, 1], Q, m, lr, T)
        print(" ".join("%.6f" % v for v in losses))
        print("%d" % slot)
        for row in np.asarray(ring).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
