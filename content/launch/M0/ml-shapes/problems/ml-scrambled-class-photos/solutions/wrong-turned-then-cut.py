import sys
import numpy as np


def colours_first(photos):
    b, h, w, c = photos.shape
    return photos.swapaxes(1, 3).reshape(b, c, h, w)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, h, w, c = [int(x) for x in data[at:at + 4]]
        at += 4
        size = b * h * w * c
        photos = np.array(data[at:at + size], dtype=np.int64).reshape(b, h, w, c)
        at += size
        out = colours_first(photos)
        print(*out.shape)
        for row in out.reshape(-1, out.shape[-1]).tolist():
            print(*row)


main()
