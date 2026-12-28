import sys
import numpy as np


def layer_by_columns(x, w, b, stride, pad):
    N, C, H, W = x.shape
    M, _, kh, kw = w.shape
    Hp, Wp = H + 2 * pad, W + 2 * pad
    padded = np.zeros((N, C, Hp, Wp))
    padded[:, :, pad:pad + H, pad:pad + W] = x
    tops = np.arange(0, Hp - kh + 1, stride)
    lefts = np.arange(0, Wp - kw + 1, stride)
    start = (tops[:, None] * Wp + lefts).ravel()
    offset = (np.arange(kh)[:, None] * Wp + np.arange(kw)).ravel()
    table = offset[:, None] + start
    picked = padded.reshape(N, C, -1)[:, :, table]
    cols = picked.transpose(1, 2, 0, 3).reshape(C * kh * kw, -1)
    out = w.reshape(M, -1).astype(np.float64) @ cols + b[:, None]
    out = out.reshape(M, N, len(tops), len(lefts)).transpose(1, 0, 2, 3)
    counts = np.zeros(Hp * Wp, dtype=np.int64)
    counts[table.ravel()] += 1
    counts = counts.reshape(Hp, Wp)[pad:pad + H, pad:pad + W]
    return cols, out, counts


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    lines = []

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        N, C, H, W, M, kh, kw, stride, pad, q = (int(v) for v in take(10))
        x = take(N, C, H, W)
        w = take(M, C, kh, kw)
        b = take(M)
        asked = take(q)
        cols, out, counts = layer_by_columns(x, w, b, stride, pad)
        lines.append("%d %d" % cols.shape)
        for j in asked:
            lines.append(" ".join("%d" % v for v in cols[:, j]))
        for row in out.reshape(-1, out.shape[-1]).tolist():
            lines.append(" ".join("%.2f" % v for v in row))
        for row in counts.tolist():
            lines.append(" ".join("%d" % v for v in row))
    print("\n".join(lines))


main()
