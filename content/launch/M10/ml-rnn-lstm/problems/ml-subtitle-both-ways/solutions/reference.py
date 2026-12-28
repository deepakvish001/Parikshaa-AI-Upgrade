import sys
import numpy as np


def both_ways(X, lengths, ahead, back, V):
    N, T, _ = X.shape
    steps = np.arange(T)
    real = steps[None, :] < lengths[:, None]
    turn = np.where(real, lengths[:, None] - 1 - steps, steps)
    rows = np.arange(N)[:, None]

    def run(inputs, cell):
        W, U, b = cell
        drive = inputs @ W + b
        h = np.zeros((N, len(b)))
        states = np.empty((N, T, len(b)))
        for t in range(T):
            h = np.tanh(drive[:, t] + h @ U)
            states[:, t] = h
        return states

    first = run(X, ahead)
    second = run(X[rows, turn], back)[rows, turn]
    scores = np.concatenate((first, second), axis=2) @ V
    return np.where(real[:, :, None], scores, 0.0)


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
        N, T, D, F, B, K = (int(v) for v in take(6))
        lengths = take(N, kind=np.int64)
        X = take(N, T, D)
        ahead = (take(D, F), take(F, F), take(F))
        back = (take(D, B), take(B, B), take(B))
        V = take(F + B, K)
        scores = both_ways(X, lengths, ahead, back, V)
        for row in scores.reshape(N, T * K):
            print(" ".join("%.6f" % v for v in row))


main()
