import sys
import numpy as np


def both_ways(X, lengths, ahead, back, V):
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
