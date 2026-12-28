import sys
import numpy as np


def ink_line(img):
    count = np.bincount(img.ravel(), minlength=256)
    grey = np.arange(256)
    n, total = count.sum(), (count * grey).sum()
    n0 = np.cumsum(count)[:255]
    s0 = np.cumsum(count * grey)[:255]
    ok = np.flatnonzero((n0 > 0) & (n0 < n))
    if len(ok) == 0:
        return -1, 0.0, 0.0
    n0, s0 = n0[ok], s0[ok]
    n1, s1 = n - n0, total - s0
    b = (n0 / n) * (n1 / n) * (s0 / n0 - s1 / n1) ** 2
    gap = (s0 / n0 - s1 / n1) ** 2
    T = int(ok[np.argmax(gap > gap.max() - 1e-9)])
    best = b[np.argmax(gap > gap.max() - 1e-9)]
    v = (count * (grey - total / n) ** 2).sum() / n
    return T, best, best / v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        T, b, clear = ink_line(img)
        print("%d %.6f %.6f" % (T, b, clear))


main()
