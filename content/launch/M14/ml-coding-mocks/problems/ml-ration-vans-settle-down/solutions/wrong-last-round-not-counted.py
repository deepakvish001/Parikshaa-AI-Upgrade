import sys
import numpy as np


def settle_vans(houses, starts, limit):
    vans = starts.astype(np.float64)
    k, d = vans.shape
    picks, rounds = None, 0
    while rounds < limit:
        rounds += 1
        gaps = ((houses[:, None, :] - vans[None, :, :]) ** 2).sum(axis=2)
        now = np.argmax(gaps <= gaps.min(axis=1, keepdims=True) + 1e-7, axis=1)
        if picks is not None and np.array_equal(now, picks):
            rounds -= 1
            break
        picks = now
        came = np.bincount(picks, minlength=k)
        sums = np.stack([np.bincount(picks, weights=houses[:, j], minlength=k) for j in range(d)], axis=1)
        some = came > 0
        vans[some] = sums[some] / came[some, None]
    spread = ((houses - vans[picks]) ** 2).sum(axis=1).mean()
    return picks, vans, rounds, spread


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, limit = (int(v) for v in data[at:at + 4])
        at += 4
        houses = data[at:at + n * d].reshape(n, d)
        at += n * d
        starts = data[at:at + k * d].reshape(k, d)
        at += k * d
        picks, vans, rounds, spread = settle_vans(houses, starts, limit)
        print("%d %.6f" % (rounds, spread))
        print(" ".join(str(int(p)) for p in picks))
        for c in vans:
            print(" ".join("%.6f" % v for v in c))


main()
