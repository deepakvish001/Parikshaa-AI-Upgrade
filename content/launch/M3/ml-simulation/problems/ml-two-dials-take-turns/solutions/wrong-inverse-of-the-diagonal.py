import sys
import numpy as np


def turn_dials(mu, L, x, z, skip):
    rounds, c, d = z.shape
    gap = x - mu
    own = np.diag(L)
    pull = -L / own[:, None]
    np.fill_diagonal(pull, 0.0)
    push = z * np.sqrt(np.diag(np.linalg.inv(L)))
    notes = np.empty((rounds, c, d))
    for i in range(rounds):
        for j in range(d):
            gap[:, j] = gap @ pull[j] + push[i, :, j]
        notes[i] = gap
    kept = notes[skip:].reshape(-1, d)
    mean = kept.mean(axis=0)
    away = kept - mean
    return mu + mean, away.T @ away / len(kept)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = 1
        for s in shape:
            size *= s
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        d, c, rounds, skip = (int(v) for v in take(4))
        mu, link, x, z = take(d), take(d, d), take(c, d), take(rounds, c, d)
        mean, cov = turn_dials(mu, link, x, z, skip)
        print(" ".join("%.8f" % v for v in mean))
        for row in cov:
            print(" ".join("%.8f" % v for v in row))


main()
