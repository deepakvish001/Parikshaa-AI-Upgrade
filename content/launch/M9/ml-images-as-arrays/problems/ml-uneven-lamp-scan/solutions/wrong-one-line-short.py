import sys
import numpy as np


def ledger_ink(img, r, c):
    H, W = img.shape
    table = np.zeros((H + 1, W + 1), dtype=np.int64)
    table[1:, 1:] = img.astype(np.int64).cumsum(axis=0).cumsum(axis=1)
    i, j = np.arange(H), np.arange(W)
    top, low = np.maximum(i - r, 0), np.maximum(np.minimum(i + r, H), 1)
    left, right = np.maximum(j - r, 0), np.maximum(np.minimum(j + r, W), 1)
    low, right = np.maximum(low, top + 1), np.maximum(right, left + 1)
    a, b = table[low], table[top]
    total = a[:, right] - a[:, left] - b[:, right] + b[:, left]
    size = np.outer(low - top, right - left)
    mean = total / size
    return mean, img < mean - c


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W, r, c = [int(x) for x in data[at:at + 4]]
        at += 4
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        mean, ink = ledger_ink(img, r, c)
        for m, row in zip(mean, ink):
            out.append("%.6f %s" % (m.sum(), "".join("#" if v else "." for v in row)))
    print("\n".join(out))


main()
