import sys
import numpy as np


def stencil_pass(grid, weights, stride, pad, dilation, fill):
    pass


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
