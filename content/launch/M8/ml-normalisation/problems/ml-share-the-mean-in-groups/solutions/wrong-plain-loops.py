import sys
import numpy as np


def level_groups(x, G, gain, shift, eps):
    N, C, H, W = x.shape
    size = C // G
    y = np.zeros(x.shape)
    for n in range(N):
        for g in range(G):
            total = squares = 0.0
            count = size * H * W
            for c in range(g * size, (g + 1) * size):
                for h in range(H):
                    for w in range(W):
                        total += x[n, c, h, w]
            mean = total / count
            for c in range(g * size, (g + 1) * size):
                for h in range(H):
                    for w in range(W):
                        squares += (x[n, c, h, w] - mean) ** 2
            root = (squares / count + eps) ** 0.5
            for c in range(g * size, (g + 1) * size):
                for h in range(H):
                    for w in range(W):
                        y[n, c, h, w] = gain[c] * (x[n, c, h, w] - mean) / root + shift[c]
    return y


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
