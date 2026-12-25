import sys
import numpy as np


def soften(img, k):
    r, c = img.shape
    live = img >= 0

    def boxes(a):
        table = np.zeros((r + 1, c + 1), dtype=np.int64)
        table[1:, 1:] = a.cumsum(axis=0).cumsum(axis=1)
        top = np.maximum(np.arange(r) - k, 0)
        bottom = np.minimum(np.arange(r) + k + 1, r)
        left = np.maximum(np.arange(c) - k, 0)
        right = np.minimum(np.arange(c) + k + 1, c)
        return (table[np.ix_(bottom, right)] - table[np.ix_(top, right)]
                - table[np.ix_(bottom, left)] + table[np.ix_(top, left)])

    total = boxes(np.where(live, img, 0))
    count = boxes(live.astype(np.int64))
    return np.where(count > 0, total // np.maximum(count, 1), -1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        r, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        img = data[at:at + r * c].reshape(r, c)
        at += r * c
        for row in soften(img, k).tolist():
            print(*row)


main()
