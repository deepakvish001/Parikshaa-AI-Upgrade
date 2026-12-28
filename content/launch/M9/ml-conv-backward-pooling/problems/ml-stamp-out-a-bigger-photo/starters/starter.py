import sys
import numpy as np


def way_back(x, w, s, p, size):
    return None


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
