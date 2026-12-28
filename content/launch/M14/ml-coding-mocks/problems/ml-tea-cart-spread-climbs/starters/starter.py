import sys
import numpy as np


def nearest(points, places):
    """The number of the nearest cart for every bench. This function is right."""
    gaps = ((points[:, None, :] - places[None, :, :]) ** 2).sum(axis=2)
    low = gaps.min(axis=1, keepdims=True)
    return np.argmax(gaps <= low + 1e-9, axis=1)


def settle_carts(points, start, rounds):
    places = start.copy()
    picks = np.zeros(len(points), dtype=np.int64)
    spreads = []
    for _ in range(rounds):
        new_picks = nearest(points, places)
        for j in range(len(places)):
            mine = points[picks == j]
            if len(mine) > 0:
                places[j] = mine.mean(axis=0)
        picks = new_picks
        spreads.append(((points - places[picks]) ** 2).sum(axis=1).mean())
    return picks, places, spreads


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, d, rounds = (int(v) for v in data[at:at + 4])
        at += 4
        points = data[at:at + n * d].reshape(n, d)
        at += n * d
        start = data[at:at + k * d].reshape(k, d)
        at += k * d
        picks, places, spreads = settle_carts(points, start, rounds)
        print(" ".join(map(str, picks.tolist())))
        for row in places.tolist():
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in spreads))


main()
