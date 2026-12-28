import sys
import numpy as np


def redraw_median(late, b, seed, level):
    n = len(late)
    places = np.random.default_rng(seed).integers(0, n, size=(b, n))
    found = np.sort(late[places], axis=1)[:, n // 2]
    low, high = np.percentile(found, [(100 - level) / 2, (100 + level) / 2])
    return np.median(late), found.std(ddof=1), low, high


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, seed, level = (int(x) for x in data[at:at + 4])
        at += 4
        late = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f %.6f %.6f %.6f" % tuple(redraw_median(late, b, seed, level)))


main()
