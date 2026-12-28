import sys
import numpy as np


def split_tastes(V, W0, H0, steps, eps):
    W, H = W0.copy(), H0.copy()
    for _ in range(steps):
        new_h = H * (W.T @ V) / (W.T @ W @ H + eps)
        W = W * (V @ H.T) / (W @ (H @ H.T) + eps)
        H = new_h
    error = np.sqrt(((V - W @ H) ** 2).sum())
    return W, H, error


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols, kind):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).astype(kind).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        m, n, k, steps = map(int, data[at:at + 4])
        eps = float(data[at + 4])
        at += 5
        V, W0, H0 = take(m, n, np.int64), take(m, k, np.float64), take(k, n, np.float64)
        kept = V.copy(), W0.copy(), H0.copy()
        W, H, error = split_tastes(V, W0, H0, steps, eps)
        if not all(np.array_equal(a, b) for a, b in zip((V, W0, H0), kept)):
            print("input changed")
            continue
        print("%.6f" % error)
        for row in W.tolist() + H.tolist():
            print(" ".join("%.6f" % x for x in row))


main()
