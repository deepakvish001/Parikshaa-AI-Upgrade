import sys
import numpy as np


def counters_and_shuffle(x, layers, pad):
    pass


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(kind, *shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=kind).reshape(shape)

    lines = []
    for _ in range(int(take(np.int64, 1)[0])):
        N, C, H, W, L, pad = take(np.int64, 6).tolist()
        x = take(np.int64, N, C, H, W)
        layers = []
        for _ in range(L):
            M, g, kh, kw = take(np.int64, 4).tolist()
            w = take(np.float64, M, C // g, kh, kw)
            layers.append((w, take(np.float64, M), g))
            C = M
        out, reach = counters_and_shuffle(x, layers, pad)
        for row in out.reshape(-1, out.shape[-1]).tolist():
            lines.append(" ".join("%.6f" % v for v in row))
        for row in reach.tolist():
            lines.append(" ".join("%d" % v for v in row))
    print("\n".join(lines))


main()
