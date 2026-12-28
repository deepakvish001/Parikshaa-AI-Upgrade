import sys
import numpy as np


def weights(parts, length):
    table = np.zeros((parts, length))
    for i in range(parts):
        lo = i * length // parts
        hi = -(-(i + 1) * length // parts)
        table[i, lo:hi] = 1.0 / (hi - lo)
    return table


def pool_to_grid(x, g, a, b):
    C, H, W = x.shape
    down = weights(a, H)
    right = weights(b, W)
    out = down @ x @ right.T
    dx = np.zeros(x.shape)
    for i in range(a):
        for j in range(b):
            size = np.outer(down[i], right[j])
            dx[:, size > 0] = g[:, i, j][:, None] * size[size > 0]
    return out, dx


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
