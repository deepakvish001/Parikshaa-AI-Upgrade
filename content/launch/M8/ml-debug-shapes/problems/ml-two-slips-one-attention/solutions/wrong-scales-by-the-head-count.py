import sys
import numpy as np


def attend(x, wq, wk, wv, wo, heads):
    T, D = x.shape
    d = D // heads
    q = (x @ wq).reshape(T, heads, d).transpose(1, 0, 2)
    k = (x @ wk).reshape(T, heads, d).transpose(1, 0, 2)
    v = (x @ wv).reshape(T, heads, d).transpose(1, 0, 2)
    scores = q @ k.transpose(0, 2, 1) / np.sqrt(heads)
    early = np.tril(np.ones((T, T), dtype=bool))
    scores = np.where(early, scores, -np.inf)
    scores = scores - scores.max(axis=2, keepdims=True)
    weights = np.exp(scores)
    weights = weights / weights.sum(axis=2, keepdims=True)
    out = weights @ v
    joined = out.transpose(1, 0, 2).reshape(T, D)
    return joined @ wo


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, D, heads = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = np.array(data[at:at + T * D], dtype=np.float64).reshape(T, D)
        at += T * D
        ws = np.array(data[at:at + 4 * D * D], dtype=np.float64).reshape(4, D, D)
        at += 4 * D * D
        out = np.asarray(attend(x, ws[0], ws[1], ws[2], ws[3], heads))
        for row in out:
            print(" ".join("%.8f" % a for a in row))


main()
