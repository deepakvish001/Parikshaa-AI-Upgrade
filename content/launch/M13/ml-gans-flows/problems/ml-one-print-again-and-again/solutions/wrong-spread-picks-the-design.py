import sys
import numpy as np


def variety(x, centres, spread, r):
    k = len(centres)
    gap = ((x[:, None, :] - centres[None, :, :]) ** 2).sum(axis=2)
    near = (gap / spread ** 2).argmin(axis=1)
    good = gap[np.arange(len(x)), near] <= (r * spread[near]) ** 2
    counts = np.bincount(near[good], minlength=k)
    total = int(counts.sum())
    if total == 0:
        return 0, 0, np.log(k)
    p = counts[counts > 0] / total
    return total, len(p), float((p * np.log(p * k)).sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = (int(v) for v in data[at:at + 3])
        r = float(data[at + 3])
        at += 4
        centres = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        spread = np.array(data[at:at + k], dtype=np.float64)
        at += k
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        total, covered, kl = variety(x, centres, spread, r)
        print("%d %d %.6f" % (total, covered, abs(kl)))


main()
