import sys
import numpy as np


def stencil_pass(grid, weights, stride, pad, dilation, fill):
    (sw, sh), (ph, pw), (dh, dw) = stride, pad, dilation
    H, W = grid.shape
    kh, kw = weights.shape
    P = np.full((H + 2 * ph, W + 2 * pw), fill, dtype=np.int64)
    P[ph:ph + H, pw:pw + W] = grid
    rows = (H + 2 * ph - dh * (kh - 1) - 1) // sh + 1
    cols = (W + 2 * pw - dw * (kw - 1) - 1) // sw + 1
    out = np.zeros((rows, cols), dtype=np.int64)
    for i in range(kh):
        for j in range(kw):
            out += weights[i, j] * P[i * dh::sh, j * dw::sw][:rows, :cols]
    return out


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        H, W, kh, kw, sh, sw, ph, pw, dh, dw, fill = (int(v) for v in data[at:at + 11])
        at += 11
        grid = data[at:at + H * W].reshape(H, W)
        at += H * W
        weights = data[at:at + kh * kw].reshape(kh, kw)
        at += kh * kw
        out = stencil_pass(grid, weights, (sh, sw), (ph, pw), (dh, dw), fill)
        print(len(out), len(out[0]))
        for row in out:
            print(" ".join("%d" % v for v in row))


main()
