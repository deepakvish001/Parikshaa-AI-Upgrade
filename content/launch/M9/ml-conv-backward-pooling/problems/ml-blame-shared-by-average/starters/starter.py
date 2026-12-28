import sys
import numpy as np


def share_blame(x, g, k, s, p):
    pass


def show(a):
    for row in a.reshape(-1, a.shape[-1]):
        print(" ".join("%.6f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, kh, kw, sh, sw, ph, pw = (int(v) for v in data[at:at + 9])
        at += 9
        ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        g = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        out, dx = share_blame(x, g, (kh, kw), (sh, sw), (ph, pw))
        show(out)
        show(dx)


main()
