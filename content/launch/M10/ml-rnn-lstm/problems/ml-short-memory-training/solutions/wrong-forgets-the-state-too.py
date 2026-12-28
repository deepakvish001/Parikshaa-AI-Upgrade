import sys
import numpy as np


def cut_blame(X, Y, W, U, b, v, k):
    N, T, _ = X.shape
    H = len(b)
    h = np.zeros((N, T + 1, H))
    drive = X @ W + b
    for t in range(T):
        if t % k == 0:
            h[:, t] = 0.0
        h[:, t + 1] = np.tanh(drive[:, t] + h[:, t] @ U)
    miss = h[:, 1:] @ v - Y

    def blame_for(chunk):
        grad = np.zeros((H, H))
        later = np.zeros((N, H))
        for t in range(T - 1, -1, -1):
            if (t + 1) % chunk == 0:
                later = np.zeros((N, H))
            inner = (miss[:, t:t + 1] * v + later) * (1.0 - h[:, t + 1] ** 2)
            grad += h[:, t].T @ inner
            later = inner @ U.T
        return grad

    full = blame_for(T)
    cut = blame_for(k)
    size = np.linalg.norm(full)
    gap = np.linalg.norm(cut - full) / size if size > 0 else 0.0
    return cut, gap


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, T, D, H, k = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T)
        W, U, b, v = take(D, H), take(H, H), take(H), take(H)
        cut, gap = cut_blame(X, Y, W, U, b, v, k)
        print("%.6f" % gap)
        for row in cut:
            print(" ".join("%.6f" % x for x in row))


main()
