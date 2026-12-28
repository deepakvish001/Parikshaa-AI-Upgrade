import sys
import numpy as np


def learn_and_keep(w0, X_old, y_old, X_new, y_new, strengths, room):
    n = len(y_new)
    use = np.mean(X_old ** 2, axis=0)
    gram = X_new.T @ X_new / n
    pull = X_new.T @ y_new / n

    def loss(W, X, y):
        return np.mean((W @ X.T - y) ** 2, axis=-1) / 2

    left = gram + strengths[:, None, None] * np.diag(use)
    right = pull + strengths[:, None] * (use * w0)
    W = np.linalg.solve(left, right[:, :, None])[:, :, 0]
    new = loss(W, X_new, y_new)
    old = loss(W, X_old, y_old)
    fits = old <= loss(w0, X_old, y_old) + room
    if not fits.any():
        return new, old, 0, w0
    order = np.argsort(strengths)
    low, high = 0, len(order) - 1
    while low < high:
        mid = (low + high) // 2
        if fits[order[mid]]:
            high = mid
        else:
            low = mid + 1
    pick = int(order[low])
    return new, old, pick + 1, W[pick]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(rows, columns):
        nonlocal at
        at += rows * columns
        return data[at - rows * columns:at].reshape(rows, columns)

    for _ in range(int(data[0])):
        d, m, n, s, room = take(1, 5)[0]
        d, m, n, s = int(d), int(m), int(n), int(s)
        w0 = take(1, d)[0]
        old = take(m, d + 1)
        new = take(n, d + 1)
        strengths = take(1, s)[0]
        a, b, pick, w = learn_and_keep(w0, old[:, :d], old[:, d], new[:, :d], new[:, d], strengths, float(room))
        print(" ".join("%.9f" % v for v in a))
        print(" ".join("%.9f" % v for v in b))
        print(int(pick), " ".join("%.9f" % v for v in w))


main()
