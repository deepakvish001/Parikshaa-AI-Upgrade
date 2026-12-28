import sys
import numpy as np


def loss_and_blame(X, Y, W, U, b, V, c):
    pass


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
        N, T, D, H, K = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T, kind=np.int64)
        W, U, b = take(D, H), take(H, H), take(H)
        V, c = take(H, K), take(K)
        loss, *grads = loss_and_blame(X, Y, W, U, b, V, c)
        print("%.6f" % loss)
        for grad in grads:
            for row in np.atleast_2d(grad):
                print(" ".join("%.6f" % v for v in row))


main()
