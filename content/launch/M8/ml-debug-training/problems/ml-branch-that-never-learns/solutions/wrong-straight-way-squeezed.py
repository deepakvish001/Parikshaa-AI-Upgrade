import sys
import numpy as np


def forward(X, A, B, rounds):
    H, T = [np.tanh(X @ A)], []
    for _ in range(rounds):
        T.append(np.tanh(H[-1] @ B))
        H.append(H[-1] + T[-1])
    return H, T  # H[0] ... H[rounds], and T[i] = tanh(H[i] B)


def gradients(X, y, A, B, v, rounds):
    H, T = forward(X, A, B, rounds)
    error = H[-1] @ v - y
    G = np.outer(2 * error / len(y), v)  # slope of the loss for H[rounds]
    dv = H[-1].T @ (2 * error / len(y))
    dB = np.zeros_like(B)
    for i in reversed(range(rounds)):
        inner = G * (1 - T[i] ** 2)
        dB = dB + H[i].T @ inner
        G = inner + inner @ B.T  # slope of the loss for H[i]
    dA = X.T @ (G * (1 - H[0] ** 2))
    return np.mean(error ** 2), dA, dB, dv


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    def show(values):
        print(" ".join("%.8f" % z for z in np.ravel(values)))

    for _ in range(int(data[0])):
        n, d, k, rounds, steps = (int(z) for z in data[at:at + 5])
        at += 5
        lr = take(1)[0]
        table = take(n, d + 1)
        X, y = table[:, :d], table[:, d]
        A, B, v = take(d, k), take(k, k), take(k)
        losses = []
        for _ in range(steps):
            loss, dA, dB, dv = gradients(X, y, A, B, v, rounds)
            losses.append(loss)
            A, B, v = A - lr * dA, B - lr * dB, v - lr * dv
        losses.append(np.mean((forward(X, A, B, rounds)[0][-1] @ v - y) ** 2))
        for out in (losses, A, B, v):
            show(out)


main()
