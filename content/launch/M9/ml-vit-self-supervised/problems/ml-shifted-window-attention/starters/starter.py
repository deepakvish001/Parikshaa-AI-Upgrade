import sys
import numpy as np


def fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw):
    # TODO: your code here
    return np.zeros((x.shape[0], x.shape[1], WQ.shape[1]))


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
