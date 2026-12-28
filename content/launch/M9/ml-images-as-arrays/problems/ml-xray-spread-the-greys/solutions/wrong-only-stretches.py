import sys
import numpy as np


def spread_greys(photo):
    hist = np.bincount(photo.ravel(), minlength=256)
    upto = np.cumsum(hist)
    lowest = int(hist[photo.min()])
    room = photo.size - lowest
    if room == 0:
        return hist, photo.astype(np.int64)
    low, high = int(photo.min()), int(photo.max())
    table = (2 * 255 * (np.arange(256) - low) + high - low) // (2 * (high - low))
    return hist, table[photo]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        photo = data[at:at + H * W].astype(np.uint8).reshape(H, W)
        at += H * W
        hist, new = spread_greys(photo)
        if len(hist) != 256 or np.shape(new) != (H, W):
            print("wrong shape")
            continue
        print(" ".join("%d:%d" % (v, hist[v]) for v in range(256) if hist[v]))
        for row in new.tolist():
            print(" ".join("%d" % v for v in row))


main()
