import sys
import numpy as np


def writer_block(Y, notes, lens, heads, W):
    B, T, d = Y.shape
    S = notes.shape[1]
    k = d // heads

    def norm(x):
        return (x - x.mean(axis=-1, keepdims=True)) / np.sqrt(x.var(axis=-1, keepdims=True) + 1e-5)

    def split(x):
        return x.reshape(B, x.shape[1], heads, k).transpose(0, 2, 1, 3)

    def attend(x, z, q, key, v, o, allowed):
        s = split(x @ W[q]) @ split(z @ W[key]).transpose(0, 1, 3, 2) / np.sqrt(k)
        s = np.where(allowed, s, -np.inf)
        s = s - s.max(axis=-1, keepdims=True)
        w = np.exp(s)
        w = w / w.sum(axis=-1, keepdims=True)
        mixed = (w @ split(z @ W[v])).transpose(0, 2, 1, 3).reshape(B, T, d)
        return mixed @ W[o]

    written = np.tril(np.ones((T, T), dtype=bool))
    real = (np.arange(S) < lens[:, None])[:, None, None, :] & (np.arange(S) <= np.arange(T)[:, None])
    x = norm(Y)
    Y = Y + attend(x, x, "sq", "sk", "sv", "so", written)
    Y = Y + attend(norm(Y), notes, "cq", "ck", "cv", "co", real)
    return Y + np.maximum(0, norm(Y) @ W["f1"]) @ W["f2"]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, S, d, heads, m = (int(x) for x in data[at:at + 6])
        at += 6
        lens = np.array(data[at:at + B], dtype=np.int64)
        at += B

        def take(*shape):
            nonlocal at
            n = int(np.prod(shape))
            at += n
            return np.array(data[at - n:at], dtype=np.float64).reshape(shape)

        Y, notes = take(B, T, d), take(B, S, d)
        W = {name: take(d, d) for name in ("sq", "sk", "sv", "so", "cq", "ck", "cv", "co")}
        W["f1"], W["f2"] = take(d, m), take(m, d)
        for row in writer_block(Y, notes, lens, heads, W).reshape(B * T, d):
            print(" ".join("%.6f" % x for x in row))


main()
