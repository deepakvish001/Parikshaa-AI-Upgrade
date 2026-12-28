import sys
import numpy as np


def edge_scores(truth, guess, ds):
    H, W = truth.shape
    FAR = 10000

    def edge(mask):
        wide = np.pad(mask == 1, 1, mode="edge")
        inside = wide[:-2, 1:-1] & wide[2:, 1:-1] & wide[1:-1, :-2] & wide[1:-1, 2:]
        return (mask == 1) & ~inside

    rows = np.arange(H)[:, None]
    step = np.arange(W)
    across = (step[:, None] - step[None, :]) ** 2

    def nearest(some, others):
        above = np.maximum.accumulate(np.where(others, rows, -FAR), axis=0)
        below = np.minimum.accumulate(np.where(others, rows, 2 * FAR)[::-1], axis=0)[::-1]
        down = np.minimum(rows - above, below - rows) ** 2
        parts = [np.zeros(0, dtype=np.int64)]
        for r in range(H):
            cols = np.flatnonzero(some[r])
            if len(cols):
                parts.append((down[r] + across[cols]).min(axis=1))
        return np.sort(np.concatenate(parts))

    T, G = edge(truth), edge(guess)
    Q = len(ds)
    if not T.any() and not G.any():
        return np.ones((Q, 3))
    if not T.any() or not G.any():
        return np.zeros((Q, 3))
    limit = ds * ds
    p = np.searchsorted(nearest(G, T), limit, side="right") / G.sum()
    q = np.searchsorted(nearest(T, G), limit, side="right") / T.sum()
    both = p + q
    f = 2 * p * q / np.where(both > 0, both, 1.0)
    return np.stack([p, q, f], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, Q = [int(x) for x in data[at:at + 3]]
        at += 3
        ds = np.array(data[at:at + Q], dtype=np.float64)
        at += Q
        truth = np.array([list(row) for row in data[at:at + H]], dtype=np.int64)
        guess = np.array([list(row) for row in data[at + H:at + 2 * H]], dtype=np.int64)
        at += 2 * H
        result = edge_scores(truth, guess, ds)
        for row in np.asarray(result).tolist():
            print("%.6f %.6f %.6f" % tuple(row))


main()
