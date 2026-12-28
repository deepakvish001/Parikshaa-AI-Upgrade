import sys
import numpy as np


def add_seats(E, real, P, G):
    mask = real == 1
    seats = np.minimum(np.broadcast_to(np.arange(real.shape[1]), real.shape)[mask], len(P) - 1)
    H = E.copy()
    H[mask] += P[seats]
    D = np.zeros_like(P)
    np.add.at(D, seats, G[mask])
    return H, D


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(shape, kind):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        B, T, d, L = [int(x) for x in data[at:at + 4]]
        at += 4
        real = take((B, T), np.int64)
        E = take((B, T, d), np.float64)
        P = take((L, d), np.float64)
        G = take((B, T, d), np.float64)
        H, D = add_seats(E, real, P, G)
        for row in list(H.reshape(-1, d)) + list(D):
            print(" ".join("%.6f" % (x + 0.0) for x in row))


main()
