import sys
import numpy as np


def table(P, C):
    return np.sqrt(np.stack([((P - c) ** 2).sum(axis=1) for c in C], axis=1))


def settle(P, C):
    far = table(P, C)
    two = np.partition(far, 1, axis=1)
    return far.argmin(axis=1), two[:, 0], two[:, 1]


def fewer_looks(X, C, rounds):
    n, k = len(X), len(C)
    C = C.astype(np.float64)
    home, up, low = settle(X, C)
    looks = n * k
    for _ in range(rounds):
        count = np.bincount(home, minlength=k)
        total = np.stack([np.bincount(home, weights=column, minlength=k) for column in X.T], axis=1)
        new = np.where(count[:, None] > 0, total / np.maximum(count, 1)[:, None], C)
        moved = np.sqrt(((new - C) ** 2).sum(axis=1))
        C = new
        up = up + moved[home]
        low = low - moved.max()
        between = table(C, C)
        np.fill_diagonal(between, np.inf)
        half = between.min(axis=1) / 2
        bar = np.maximum(low, half[home])
        ask = np.flatnonzero(up > bar)
        looks += len(ask)
        up[ask] = np.sqrt(((X[ask] - C[home[ask]]) ** 2).sum(axis=1))
        again = ask[up[ask] > bar[ask]]
        looks += len(again) * (k - 1)
        if len(again):
            home[again], up[again], low[again] = settle(X[again], C)
    return C, looks


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, rounds = (int(v) for v in data[at:at + 4])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        C = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        depots, looks = fewer_looks(X, C, rounds)
        print(looks)
        for c in depots:
            print(" ".join("%.6f" % (v + 0.0) for v in c))


main()
