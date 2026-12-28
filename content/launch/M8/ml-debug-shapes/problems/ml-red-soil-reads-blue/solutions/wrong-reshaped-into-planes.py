import sys
import numpy as np


def prepare_photos(photos, mean, std):
    x = photos[..., ::-1] / 255.0
    x = (x - mean) / std
    b, h, w, c = x.shape
    return x.reshape(b, c, h, w)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, h, w = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        mean = np.array(data[at:at + 3], dtype=np.float64)
        std = np.array(data[at + 3:at + 6], dtype=np.float64)
        at += 6
        size = b * h * w * 3
        photos = np.array(data[at:at + size], dtype=np.int64).reshape(b, h, w, 3)
        at += size
        out = np.asarray(prepare_photos(photos, mean, std))
        print(*out.shape)
        for photo in out:
            for plane in photo:
                print(" ".join("%.6f" % v for v in plane.ravel()))


main()
