import sys
import numpy as np


def spoil_batch(photos, noise, days, share):
    left = share[days - 1].reshape(-1, 1, 1, 1)
    return np.sqrt(left) * photos + np.sqrt(1 - left) * noise


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, T = (int(x) for x in data[at:at + 5])
        at += 5
        share = np.array(data[at:at + T], dtype=np.float64)
        at += T
        days = np.array(data[at:at + N], dtype=np.int64)
        at += N
        size = N * C * H * W
        photos = np.array(data[at:at + size], dtype=np.float64).reshape(N, C, H, W)
        at += size
        noise = np.array(data[at:at + size], dtype=np.float64).reshape(N, C, H, W)
        at += size
        for photo in spoil_batch(photos, noise, days, share):
            print(" ".join("%.6f" % v for v in photo.ravel()))


main()
