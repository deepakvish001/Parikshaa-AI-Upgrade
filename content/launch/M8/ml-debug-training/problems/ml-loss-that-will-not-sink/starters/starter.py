import sys
import numpy as np


def softmax(Z):
    E = np.exp(Z - Z.max(axis=1, keepdims=True))
    return E / E.sum(axis=1, keepdims=True)


def cross_entropy(Z, y):
    at = np.arange(len(y))
    top = Z.max(axis=1)
    log_total = top + np.log(np.exp(Z - top[:, None]).sum(axis=1))
    loss = np.mean(log_total - Z[at, y])
    G = softmax(Z)
    G[at, y] -= 1
    return loss, G / len(y)


def train(X, y, W, lr, steps):
    W = W.copy()
    losses = []
    for _ in range(steps):
        Z = X @ W
        P = softmax(Z)
        loss, G = cross_entropy(P, y)
        G = P * (G - (P * G).sum(axis=1, keepdims=True))  # back through softmax
        W -= lr * X.T @ G
        losses.append(loss)
    return W, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, C, steps = map(int, data[at:at + 4])
        lr = float(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        W = np.array(data[at:at + d * C], dtype=np.float64).reshape(d, C)
        at += d * C
        W, losses = train(rows[:, :d], rows[:, d].astype(np.int64), W, lr, steps)
        print(" ".join("%.6f" % v for v in losses))
        for row in W:
            print(" ".join("%.6f" % v for v in row))


main()
