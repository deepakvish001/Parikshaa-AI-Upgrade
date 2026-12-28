import sys
import numpy as np


def soft_focus(img, sigma, s):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        sigma, s = float(data[at + 2]), float(data[at + 3])
        at += 4
        img = np.array(data[at:at + H * W], dtype=np.float64).reshape(H, W)
        at += H * W
        for row in np.asarray(soft_focus(img, sigma, s), dtype=np.float64):
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
