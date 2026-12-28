import sys
import numpy as np


def level_groups(x, G, gain, shift, eps):
    N = x.shape[0]
    pool = x.reshape(N, x.shape[1] // G, G, x.shape[2], x.shape[3])
    away = pool - pool.mean(axis=(1, 3, 4), keepdims=True)
    var = (away * away).mean(axis=(1, 3, 4), keepdims=True)
    z = (away / np.sqrt(var + eps)).reshape(x.shape)
    return gain[:, None, None] * z + shift[:, None, None]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W = (int(v) for v in data[at:at + 4])
        eps, q = float(data[at + 4]), int(data[at + 5])
        at += 6
        groups = [int(v) for v in data[at:at + q]]
        at += q
        gain = np.array(data[at:at + C], dtype=np.float64)
        shift = np.array(data[at + C:at + 2 * C], dtype=np.float64)
        at += 2 * C
        given = data[at] == "given"
        if given:
            x = np.array(data[at + 1:at + 1 + N * C * H * W], dtype=np.float64).reshape(N, C, H, W)
            at += 1 + N * C * H * W
        else:
            a, b = int(data[at + 1]), int(data[at + 2])
            at += 3
            i = np.arange(N * C * H * W, dtype=np.int64)
            x = (((a * i * i + b * i) % 10007) / 100 - 40).reshape(N, C, H, W)
            x = x * (np.arange(C) % 7 + 1)[:, None, None]
        for G in groups:
            y = np.reshape(level_groups(x, G, gain, shift, eps), (N, C, H * W))
            if given:
                for row in y.reshape(N * C, H * W):
                    print(" ".join("%.7f" % v for v in row))
            else:
                for c in range(C):
                    row = y[:, c]
                    print("%.7f %.7f %.7f %.7f" % (row.mean(), (row * row).mean(), row.min(), row.max()))


main()
