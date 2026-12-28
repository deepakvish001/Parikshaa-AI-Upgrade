import sys
import numpy as np


def memory_reach(X, h0, W, U, b, floor):
    T, k = len(X), len(b)
    h = h0
    states = np.empty((T, k))
    for t in range(T):
        h = np.tanh(X[t] @ W + h @ U + b)
        states[t] = h
    slopes = 1 - states ** 2
    P = np.eye(k)
    sizes = np.empty(T + 1)
    sizes[0] = np.sqrt(k)
    for lag in range(1, T + 1):
        P = (P * slopes[T - lag]) @ U.T
        sizes[lag] = np.sqrt((P * P).sum())
    below = np.flatnonzero(sizes < floor)
    above = np.flatnonzero(sizes >= floor)
    first = int(above[-1]) + 1 if len(above) else 0
    return sizes, first if first <= T else -1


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
        T, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X, h0, W, U, b = take(T, d), take(k), take(d, k), take(k, k), take(k)
        sizes, lag = memory_reach(X, h0, W, U, b, floor)
        print(int(lag))
        print(" ".join("%.6e" % v for v in np.asarray(sizes).reshape(T + 1)))


main()
