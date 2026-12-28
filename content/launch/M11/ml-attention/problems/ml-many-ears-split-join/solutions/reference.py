import sys
import numpy as np


def many_ears(X, WQ, WK, WV, WO, heads):
    b, n, d = X.shape
    s = d // heads

    def split(table):
        return table.reshape(b, n, heads, s).transpose(2, 0, 1, 3)

    Q, K, V = split(X @ WQ), split(X @ WK), split(X @ WV)
    scores = Q @ K.transpose(0, 1, 3, 2) / np.sqrt(s)
    A = np.exp(scores - scores.max(axis=-1, keepdims=True))
    A /= A.sum(axis=-1, keepdims=True)
    joined = (A @ V).transpose(1, 2, 0, 3).reshape(b, n, d)
    return joined @ WO, A


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        b, n, d, heads = (int(x) for x in take(4))
        X = take(b, n, d)
        WQ, WK, WV, WO = (take(d, d) for _ in range(4))
        out, maps = many_ears(X, WQ, WK, WV, WO, heads)
        out, maps = np.asarray(out, dtype=np.float64), np.asarray(maps, dtype=np.float64)
        if out.shape != (b, n, d) or maps.shape != (heads, b, n, n):
            print("wrong shape", *out.shape, *maps.shape)
            continue
        for row in out.reshape(b * n, d):
            print(" ".join("%.6f" % x for x in row))
        for row in maps[:, :, -1, :].reshape(heads * b, n):
            print(" ".join("%.6f" % x for x in row))


main()
