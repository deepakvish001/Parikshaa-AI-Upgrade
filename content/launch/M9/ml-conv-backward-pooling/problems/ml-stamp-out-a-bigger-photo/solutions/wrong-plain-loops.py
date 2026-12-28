import sys
import numpy as np


def way_back(x, w, s, p, size):
    C, H, W = x.shape
    B, kh, kw = w.shape[1:]
    (sh, sw), (ph, pw), (HB, WB) = s, p, size
    tall, wide = HB + 2 * ph, WB + 2 * pw
    if tall < kh or wide < kw:
        return None
    if (tall - kh) // sh + 1 != H or (wide - kw) // sw + 1 != W:
        return None
    x, w = x.tolist(), w.tolist()
    y = [[[0.0] * WB for _ in range(HB)] for _ in range(B)]
    for c in range(C):
        for i in range(H):
            for j in range(W):
                v = x[c][i][j]
                for b in range(B):
                    for e in range(kh):
                        r = i * sh - ph + e
                        if not 0 <= r < HB:
                            continue
                        for f in range(kw):
                            q = j * sw - pw + f
                            if 0 <= q < WB:
                                y[b][r][q] += v * w[c][b][e][f]
    return np.array(y)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, B, H, W, kh, kw, sh, sw, ph, pw, HB, WB = (int(v) for v in data[at:at + 12])
        at += 12
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        w = data[at:at + C * B * kh * kw].reshape(C, B, kh, kw).copy()
        at += C * B * kh * kw
        y = way_back(x, w, (sh, sw), (ph, pw), (HB, WB))
        if y is None:
            print("impossible")
            continue
        for row in np.asarray(y).reshape(-1, WB) + 0.0:
            print(" ".join("%.2f" % v for v in row))


main()
