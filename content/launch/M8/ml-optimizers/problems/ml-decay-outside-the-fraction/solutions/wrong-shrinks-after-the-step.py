import sys
import numpy as np


def compare(w, grads, lr, beta1, beta2, eps, lam):
    inside = np.array([[0.0], [lam], [0.0]])
    outside = np.array([[0.0], [0.0], [lam]])
    x = np.tile(w, (3, 1))
    m = np.zeros_like(x)
    v = np.zeros_like(x)
    for t, g in enumerate(grads, 1):
        h = g + inside * x
        m = beta1 * m + (1 - beta1) * h
        v = beta2 * v + (1 - beta2) * h * h
        step = lr * (m / (1 - beta1 ** t)) / (np.sqrt(v / (1 - beta2 ** t)) + eps)
        x = (x - step) * (1 - lr * outside)
    return x[1:], x[0] - x[1:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep = (int(x) for x in data[at:at + 3])
        lr, beta1, beta2, eps, lam = (float(x) for x in data[at + 3:at + 8])
        at += 8
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + R * d], dtype=np.float64).reshape(R, d)
        at += R * d
        for part in compare(w, np.tile(rows, (rep, 1)), lr, beta1, beta2, eps, lam):
            for row in part:
                print(" ".join("%.7f" % x for x in row))


main()
