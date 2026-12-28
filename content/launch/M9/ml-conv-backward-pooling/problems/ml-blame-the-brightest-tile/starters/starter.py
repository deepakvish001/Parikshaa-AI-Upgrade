import sys
import numpy as np


def blame_brightest(x, g, k, s):
    pass


def show(a):
    for row in a.reshape(-1, a.shape[-1]):
        print(" ".join("%.3f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, k, s = (int(v) for v in data[at:at + 5])
        at += 5
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        g = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        out, dx = blame_brightest(x, g, k, s)
        show(out)
        show(dx)


main()
