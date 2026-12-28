import sys
import numpy as np


def find_suspects(P, y):
    n, K = P.shape
    own = P[np.arange(n), y]
    count = np.bincount(y, minlength=K)
    total = np.bincount(y, weights=own, minlength=K)
    line = np.where(count > 0, total / np.maximum(count, 1), np.inf)
    rival = (P >= line) & (P > own[:, None])
    rival &= P == P.max(axis=1, keepdims=True)
    best = np.where(rival, P, -1)
    other = best.argmax(axis=1)
    gap = best.max(axis=1) - own
    photos = np.flatnonzero(rival.any(axis=1))
    photos = photos[np.argsort(-gap[photos], kind="stable")]
    return np.stack([photos, other[photos], gap[photos]], axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, K = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + n * (K + 1)].reshape(n, K + 1)
        at += n * (K + 1)
        found = find_suspects(table[:, 1:].copy(), table[:, 0].copy())
        print(len(found))
        for photo, other, gap in found:
            print(int(photo), int(other), int(gap))


main()
