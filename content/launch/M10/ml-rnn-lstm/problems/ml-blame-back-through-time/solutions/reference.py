import sys
import numpy as np


def loss_and_blame(X, Y, W, U, b, V, c):
    N, T, _ = X.shape
    H = len(b)
    h = np.zeros((N, T + 1, H))
    drive = X @ W + b
    for t in range(T):
        h[:, t + 1] = np.tanh(drive[:, t] + h[:, t] @ U)
    scores = h[:, 1:] @ V + c
    scores = scores - scores.max(axis=2, keepdims=True)
    logp = scores - np.log(np.exp(scores).sum(axis=2, keepdims=True))
    real = Y >= 0
    count = real.sum()
    n, s = np.nonzero(real)
    loss = -logp[n, s, Y[n, s]].sum() / count
    push = np.exp(logp)
    push[n, s, Y[n, s]] -= 1.0
    push = push * real[:, :, None] / count
    dV = np.einsum("nth,ntk->hk", h[:, 1:], push)
    dc = push.sum(axis=(0, 1))
    inner = np.empty((N, T, H))
    later = np.zeros((N, H))
    for t in range(T - 1, -1, -1):
        blame = push[:, t] @ V.T + later
        inner[:, t] = blame * (1.0 - h[:, t + 1] ** 2)
        later = inner[:, t] @ U.T
    dW = np.einsum("ntd,nth->dh", X, inner)
    dU = np.einsum("ntg,nth->gh", h[:, :-1], inner)
    db = inner.sum(axis=(0, 1))
    return loss, dW, dU, db, dV, dc


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, T, D, H, K = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T, kind=np.int64)
        W, U, b = take(D, H), take(H, H), take(H)
        V, c = take(H, K), take(K)
        loss, *grads = loss_and_blame(X, Y, W, U, b, V, c)
        print("%.6f" % loss)
        for grad in grads:
            for row in np.atleast_2d(grad):
                print(" ".join("%.6f" % v for v in row))


main()
