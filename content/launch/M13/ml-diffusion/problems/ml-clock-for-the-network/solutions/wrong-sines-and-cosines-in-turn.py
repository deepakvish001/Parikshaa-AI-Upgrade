import sys
import numpy as np


def read_the_clock(days, d, P, weights, maps):
    half = d // 2
    freq = float(P) ** (-np.arange(half) / half)
    angle = days[:, None] * freq
    codes = np.zeros((len(days), d))
    codes[:, 0:2 * half:2] = np.sin(angle)
    codes[:, 1:2 * half:2] = np.cos(angle)
    scale, shift = np.split(codes @ weights, 2, axis=1)
    new = maps * (1 + scale[:, :, None, None]) + shift[:, :, None, None]
    return codes, new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, d, P = (int(x) for x in data[at:at + 6])
        at += 6
        days = np.array(data[at:at + N], dtype=np.int64)
        at += N
        weights = np.array(data[at:at + d * 2 * C], dtype=np.float64).reshape(d, 2 * C)
        at += d * 2 * C
        maps = np.array(data[at:at + N * C * H * W], dtype=np.float64).reshape(N, C, H, W)
        at += N * C * H * W
        codes, new = read_the_clock(days, d, P, weights, maps)
        for row in codes:
            print(" ".join("%.6f" % v for v in row))
        for row in new:
            print(" ".join("%.6f" % v for v in row.ravel()))


main()
