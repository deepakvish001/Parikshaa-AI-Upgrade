import sys
import numpy as np


def peaks_round_trip(x, w, gu, k, s):
    pass


def show(a):
    for row in a.reshape(-1, a.shape[-1]) + 0.0:
        print(" ".join("%.3f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, k, s, H2, W2 = (int(v) for v in data[at:at + 7])
        at += 7
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        w = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        gu = data[at:at + C * H2 * W2].reshape(C, H2, W2).copy()
        at += C * H2 * W2
        u, dx, dw = peaks_round_trip(x, w, gu, k, s)
        show(u)
        show(dx)
        show(dw)


main()
