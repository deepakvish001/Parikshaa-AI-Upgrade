import sys
import numpy as np


def one_pass(x, y, size, lr):
    w = np.zeros(x.shape[1])
    b = 0.0
    for start in range(0, len(x), size):
        rows, truth = x[start:start + size], y[start:start + size]
        miss = rows @ w + b - truth
        grad_w = 2 * np.mean(rows * miss[:, None])
        grad_b = 2 * miss.sum() / len(rows)
        w = w - lr * grad_w
        b = b - lr * grad_b
    return w, b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, size, lr = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = np.array(data[at:at + n * (k + 1)], dtype=np.float64).reshape(n, k + 1)
        at += n * (k + 1)
        with np.errstate(all="ignore"):
            w, b = one_pass(table[:, :k], table[:, k], size, lr)
        print(" ".join("%.8f" % v for v in w), "%.8f" % b)


main()
