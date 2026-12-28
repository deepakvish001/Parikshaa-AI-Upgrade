import sys
import numpy as np


def to_pixels(x, rh, rw):
    n, k, h, w = x.shape
    c = k // (rh * rw)
    z = x.reshape(n, c, rw, rh, h, w)
    return z.transpose(0, 1, 4, 3, 5, 2).reshape(n, c, h * rh, w * rw)


def to_channels(y, rh, rw):
    n, c, tall, wide = y.shape
    h, w = tall // rh, wide // rw
    z = y.reshape(n, c, h, rh, w, rw)
    return z.transpose(0, 1, 3, 5, 2, 4).reshape(n, c * rh * rw, h, w)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        way = data[at]
        N, C, H, W, rh, rw = (int(v) for v in data[at + 1:at + 7])
        at += 7
        size = N * C * rh * rw * H * W
        numbers = np.array(data[at:at + size], dtype=np.float64)
        at += size
        if way == "up":
            result = to_pixels(numbers.reshape(N, C * rh * rw, H, W), rh, rw)
        else:
            result = to_channels(numbers.reshape(N, C, H * rh, W * rw), rh, rw)
        print(*result.shape)
        for row in result.reshape(-1, result.shape[-1]):
            print(" ".join("%d" % v for v in row))


main()
