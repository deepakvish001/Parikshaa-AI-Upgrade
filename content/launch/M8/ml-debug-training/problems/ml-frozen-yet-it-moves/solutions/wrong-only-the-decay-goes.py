import sys
import numpy as np


def forward(W, X):
    H = [X]
    for l, w in enumerate(W):
        Z = H[-1] @ w
        H.append(Z if l == len(W) - 1 else np.maximum(Z, 0))
    return H


def train_step(W, V, X, y, frozen, lr, mu, decay):
    H = forward(W, X)
    G = 2 * (H[-1] - y[:, None]) / len(X)
    for l in reversed(range(len(W))):
        grad = H[l].T @ G
        G = (G @ W[l].T) * (H[l] > 0)
        if frozen[l]:
            V[l] = mu * V[l]
            W[l] = W[l] - lr * V[l]
            continue
        V[l] = mu * V[l] + grad + decay * W[l]
        W[l] = W[l] - lr * V[l]


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, L, phases = (int(z) for z in data[at:at + 3])
        at += 3
        lr, mu, decay = take(3)
        wide = [int(z) for z in take(L + 1)]
        table = take(n, wide[0] + 1)
        X, y = table[:, :-1], table[:, -1]
        W = [take(wide[l], wide[l + 1]) for l in range(L)]
        V = [np.zeros_like(w) for w in W]
        for _ in range(phases):
            steps, *frozen = (int(z) for z in take(L + 1))
            for _ in range(steps):
                train_step(W, V, X, y, frozen, lr, mu, decay)
            print("%.8f" % np.mean((forward(W, X)[-1][:, 0] - y) ** 2))
            for w in W:
                print(" ".join("%.8f" % z for z in w.ravel()))


main()
