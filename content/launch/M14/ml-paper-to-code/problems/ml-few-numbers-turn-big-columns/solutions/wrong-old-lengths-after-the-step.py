import sys
import numpy as np


def adapted(w0, a, b, m, alpha):
    v = w0 + alpha / len(a) * (b @ a)
    n = np.sqrt((v * v).sum(axis=0))
    return v, n, m * v / n


def gradients(w0, a, b, m, alpha, x, y, mode):
    v, n, w = adapted(w0, a, b, m, alpha)
    miss = x @ w.T - y
    loss = 0.5 * (miss ** 2).sum() / len(x)
    gw = miss.T @ x / len(x)
    unit = v / n
    gm = (gw * unit).sum(axis=0)
    across = gw - unit * gm if mode == "full" else gw
    gv = across * (m / n)
    scale = alpha / len(a)
    return loss, gm, scale * (b.T @ gv), scale * (gv @ a.T)


def dora_step(w0, a, b, m, alpha, x, y, mode, lr):
    loss, gm, ga, gb = gradients(w0, a, b, m, alpha, x, y, mode)
    after = gradients(w0, a - lr * ga, b - lr * gb, m - lr * gm, alpha, x, y, mode)[0]
    if mode == "frozen":
        v = adapted(w0, a - lr * ga, b - lr * gb, m, alpha)[0]
        w = (m - lr * gm) * v / adapted(w0, a, b, m, alpha)[1]
        after = 0.5 * ((x @ w.T - y) ** 2).sum() / len(x)
    return loss, gm, ga, gb, after


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        d, k, r, count = (int(v) for v in data[at:at + 4])
        alpha, lr, mode = float(data[at + 4]), float(data[at + 5]), data[at + 6]
        at += 7
        w0, a, b, m = table(d, k), table(r, k), table(d, r), table(1, k)[0]
        x, y = table(count, k), table(count, d)
        loss, gm, ga, gb, after = dora_step(w0, a, b, m, alpha, x, y, mode, lr)
        print("%.8f %.8f" % (loss, after))
        for row in [gm, *ga, *gb]:
            print(" ".join("%.8f" % v for v in row))


main()
