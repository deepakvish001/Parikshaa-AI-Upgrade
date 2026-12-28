import sys
import numpy as np


def pool_to_grid(x, g, a, b):
    pass


def show(m):
    for row in m.reshape(-1, m.shape[-1]):
        print(" ".join("%.6f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, a, b = (int(v) for v in data[at:at + 5])
        at += 5
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        g = data[at:at + C * a * b].reshape(C, a, b).copy()
        at += C * a * b
        out, dx = pool_to_grid(x, g, a, b)
        show(out)
        show(dx)


main()
