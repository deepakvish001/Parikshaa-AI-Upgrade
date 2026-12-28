import sys
import numpy as np


def sharpness(scores):
    raised = np.exp(scores - scores.max(axis=1, keepdims=True))
    w = raised / raised.sum(axis=1, keepdims=True)
    safe = np.where(w > 0, w, 1.0)
    return w.max(axis=1), 0.0 - (w * np.log2(safe)).sum(axis=1)


def calm_report(Q, K):
    plain = Q @ K.T
    calm = plain / np.sqrt(K.shape[1])
    return np.stack(sharpness(plain) + sharpness(calm), axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        m, n, d = [int(x) for x in data[at:at + 3]]
        at += 3
        Q = table(m, d)
        K = table(n, d)
        for row in calm_report(Q, K):
            print(" ".join("%.6f" % x for x in row))


main()
