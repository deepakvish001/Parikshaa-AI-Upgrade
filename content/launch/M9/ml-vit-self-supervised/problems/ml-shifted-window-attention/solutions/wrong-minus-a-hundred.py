import sys
import numpy as np


def fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw):
    H, W, _ = x.shape
    d = WQ.shape[1]
    size = mh * mw

    def windows(grid):
        grid = np.roll(grid, (-sh, -sw), axis=(0, 1))
        grid = grid.reshape(H // mh, mh, W // mw, mw, -1)
        return grid.transpose(0, 2, 1, 3, 4).reshape(-1, size, grid.shape[-1])

    row_piece = (np.arange(H) - sh) // mh + 1
    col_piece = (np.arange(W) - sw) // mw + 1
    piece = row_piece[:, None] * (W + 1) + col_piece[None, :]
    piece = windows(piece[:, :, None])[:, :, 0]

    t = windows(x)
    q, k, v = t @ WQ, t @ WK, t @ WV
    score = q @ k.transpose(0, 2, 1) / np.sqrt(d)
    r, c = np.divmod(np.arange(size), mw)
    score = score + bias[r[:, None] - r[None, :] + mh - 1, c[:, None] - c[None, :] + mw - 1]
    score = np.where(piece[:, :, None] == piece[:, None, :], score, score - 100.0)
    score = score - score.max(axis=2, keepdims=True)
    share = np.exp(score)
    share = share / share.sum(axis=2, keepdims=True)
    out = (share @ v).reshape(H // mh, W // mw, mh, mw, d)
    out = out.transpose(0, 2, 1, 3, 4).reshape(H, W, d)
    return np.roll(out, (sh, sw), axis=(0, 1))


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        H, W, D, d, mh, mw, sh, sw = (int(v) for v in data[at:at + 8])
        at += 8
        x = table(H * W, D).reshape(H, W, D)
        WQ, WK, WV = table(D, d), table(D, d), table(D, d)
        bias = table(2 * mh - 1, 2 * mw - 1)
        out = fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)
        for row in np.asarray(out).reshape(H * W, d).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
