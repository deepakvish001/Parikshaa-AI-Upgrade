import sys
import numpy as np


def loss_and_slopes(x, y, w1, b1, w2, b2):
    n = len(x)
    z = x @ w1 + b1
    hidden = np.maximum(z, 0)
    p = hidden @ w2 + b2
    loss = 0.5 * ((p - y) ** 2).sum() / n
    dp = (p - y) / n
    g_w2 = hidden.T @ dp
    g_b2 = dp.sum(axis=0)
    dh = dp @ w2.T
    dz = dh * (x @ w1 > 0)
    g_w1 = x.T @ dz
    g_b1 = dz.sum(axis=0)
    return loss, g_w1, g_b1, g_w2, g_b2


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(rows, cols):
        nonlocal at
        block = data[at:at + rows * cols].reshape(rows, cols)
        at += rows * cols
        return block

    def show(row):
        print(" ".join("%.6f" % v for v in row))

    for _ in range(int(data[0])):
        n, d, h, m = (int(v) for v in take(1, 4)[0])
        x, y = take(n, d), take(n, m)
        w1, b1 = take(d, h), take(1, h)[0]
        w2, b2 = take(h, m), take(1, m)[0]
        loss, g_w1, g_b1, g_w2, g_b2 = loss_and_slopes(x, y, w1, b1, w2, b2)
        show([loss])
        for table in (g_w1, g_b1[None, :], g_w2, g_b2[None, :]):
            for row in table.tolist():
                show(row)


main()
