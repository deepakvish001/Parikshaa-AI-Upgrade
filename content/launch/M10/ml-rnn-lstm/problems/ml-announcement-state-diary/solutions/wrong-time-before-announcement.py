import sys
import numpy as np


def state_diary(X, h0, W, U, b):
    n, T, _ = X.shape
    diary = np.empty((n, T, len(b)))
    h = h0
    for t in range(T):
        h = np.tanh(X[:, t] @ W + h @ U + b)
        diary[:, t] = h
    return diary.transpose(1, 0, 2)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, T, d, k = (int(v) for v in data[at:at + 4])
        at += 4
        X, h0, W, U, b = take(n, T, d), take(n, k), take(d, k), take(k, k), take(k)
        diary = np.asarray(state_diary(X, h0, W, U, b)).reshape(n * T, k)
        for row in diary:
            print(" ".join("%.6f" % v for v in row))


main()
