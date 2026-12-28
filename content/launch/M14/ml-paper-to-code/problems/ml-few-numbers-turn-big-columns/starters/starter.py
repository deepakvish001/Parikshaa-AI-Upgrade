import sys
import numpy as np


def adapted(w0, a, b, m, alpha):
    return w0.copy(), np.ones(w0.shape[1]), w0.copy()


def gradients(w0, a, b, m, alpha, x, y, mode):
    return 0.0, np.zeros_like(m), np.zeros_like(a), np.zeros_like(b)


def dora_step(w0, a, b, m, alpha, x, y, mode, lr):
    return 0.0, np.zeros_like(m), np.zeros_like(a), np.zeros_like(b), 0.0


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
