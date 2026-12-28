import sys
import numpy as np


def stencil_pass(grid, weights, stride, pad, dilation, fill):
    (sh, sw), (ph, pw), (dh, dw) = stride, pad, dilation
    H, W = grid.shape
    kh, kw = weights.shape
    border = [fill] * pw
    wide = W + 2 * pw
    P = [[fill] * wide for _ in range(ph)]
    P += [border + row + border for row in grid.tolist()]
    P += [[fill] * wide for _ in range(ph)]
    K = weights.tolist()
    out = []
    for top in range(0, len(P) - dh * (kh - 1), sh):
        line = []
        for left in range(0, wide - dw * (kw - 1), sw):
            total = 0
            for i in range(kh):
                row, own = P[top + i * dh], K[i]
                for j in range(kw):
                    total += own[j] * row[left + j * dw]
            line.append(total)
        out.append(line)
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
