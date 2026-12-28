import sys
import numpy as np


def hush_padding(X, mask, W, U, b):
    N, T, _ = X.shape
    drive = X @ W + b
    h = np.zeros((N, len(b)))
    total = np.zeros_like(h)
    for t in range(T):
        real = mask[:, t:t + 1] == 1
        new = np.tanh(drive[:, t] + h @ U)
        h = np.where(real, new, 0.0)
        total += np.where(real, new, 0.0)
    count = mask.sum(axis=1, keepdims=True)
    return h, total / np.maximum(count, 1)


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
        N, T, D, H = (int(v) for v in take(4))
        mask = take(N, T, kind=np.int64)
        X = take(N, T, D)
        W, U, b = take(D, H), take(H, H), take(H)
        last, mean = hush_padding(X, mask, W, U, b)
        for row in np.concatenate((last, mean), axis=1):
            print(" ".join("%.6f" % v for v in row))


main()
