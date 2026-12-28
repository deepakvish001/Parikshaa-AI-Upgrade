import sys
import numpy as np


def last_token_heads(X, Wq, Wk, Wv, H, G):
    n, h = len(X), Wq.shape[1] // H
    q = (X[-1] @ Wq).reshape(G, H // G, h)
    K = (X @ Wk).reshape(n, G, h).transpose(1, 0, 2)
    V = (X @ Wv).reshape(n, G, h).transpose(1, 0, 2)
    S = q @ K.transpose(0, 2, 1) / np.sqrt(h)
    W = np.exp(S - S.max(axis=2, keepdims=True))
    W = W / W.sum(axis=2, keepdims=True)
    q = (X[-1] @ Wq).reshape(H, h)
    turn = np.arange(H) % G
    S = (K[turn] @ q[:, :, None])[:, :, 0] / np.sqrt(h)
    W = np.exp(S - S.max(axis=1, keepdims=True))
    W = W / W.sum(axis=1, keepdims=True)
    return (W[:, None, :] @ V[turn])[:, 0, :], 2 * G * h


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, H, G, h = (int(x) for x in data[at:at + 5])
        at += 5
        Wq, Wk, Wv = table(d, H * h), table(d, G * h), table(d, G * h)
        out, kept = last_token_heads(table(n, d), Wq, Wk, Wv, H, G)
        print(kept)
        for row in np.asarray(out).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
